/* Mindhive — Free Excel Health Check
   Parses the chosen file entirely in the browser (SheetJS) and flags:
   tidiness issues, missing data, and inconsistencies. Nothing is uploaded. */
(function () {
  "use strict";

  var MAX_BYTES = 15 * 1024 * 1024;
  var MAX_SHEETS = 3;
  var MAX_ROWS = 20000;
  var MAX_COLS = 200;

  var drop = document.getElementById("ehc-drop");
  var fileInput = document.getElementById("ehc-file");
  var statusEl = document.getElementById("ehc-status");
  var resultsEl = document.getElementById("ehc-results");

  if (!drop || !fileInput || !statusEl || !resultsEl) return;

  drop.addEventListener("click", function () { fileInput.click(); });
  drop.addEventListener("keydown", function (e) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      fileInput.click();
    }
  });
  drop.addEventListener("dragover", function (e) {
    e.preventDefault();
    drop.classList.add("is-dragover");
  });
  drop.addEventListener("dragleave", function () {
    drop.classList.remove("is-dragover");
  });
  drop.addEventListener("drop", function (e) {
    e.preventDefault();
    drop.classList.remove("is-dragover");
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  });
  fileInput.addEventListener("change", function () {
    if (fileInput.files && fileInput.files[0]) handleFile(fileInput.files[0]);
  });

  function setStatus(message, isError) {
    statusEl.hidden = !message;
    statusEl.textContent = message || "";
    statusEl.className = "ehc-status" + (isError ? " ehc-status--error" : "");
  }

  function handleFile(file) {
    resultsEl.hidden = true;
    resultsEl.innerHTML = "";

    var name = file.name || "";
    var ext = name.slice(name.lastIndexOf(".")).toLowerCase();
    if ([".xlsx", ".xls", ".csv"].indexOf(ext) === -1) {
      setStatus("That file type isn't supported. Please upload .xlsx, .xls or .csv.", true);
      return;
    }
    if (file.size > MAX_BYTES) {
      setStatus("That file is larger than 15 MB. Try a smaller file, or a single sheet exported on its own.", true);
      return;
    }
    if (typeof window.XLSX === "undefined") {
      setStatus("The checker couldn't load. Please refresh the page and try again.", true);
      return;
    }

    setStatus("Reading " + name + " …", false);

    var reader = new FileReader();
    reader.onerror = function () {
      setStatus("Couldn't read that file. Please try again.", true);
    };
    reader.onload = function (e) {
      try {
        var workbook;
        if (ext === ".csv") {
          workbook = window.XLSX.read(e.target.result, { type: "string" });
        } else {
          workbook = window.XLSX.read(e.target.result, { type: "array" });
        }
        var report = analyzeWorkbook(workbook);
        renderReport(name, report);
        setStatus("", false);
      } catch (err) {
        setStatus("Couldn't parse that file — it may be corrupted or password-protected.", true);
      }
    };

    if (ext === ".csv") {
      reader.readAsText(file);
    } else {
      reader.readAsArrayBuffer(file);
    }
  }

  // ---------- Analysis ----------

  function analyzeWorkbook(workbook) {
    var sheetNames = workbook.SheetNames.slice(0, MAX_SHEETS);
    var sheets = [];
    sheetNames.forEach(function (name) {
      var ws = workbook.Sheets[name];
      var result = analyzeSheet(name, ws);
      if (result) sheets.push(result);
    });
    return { sheets: sheets, skippedSheets: workbook.SheetNames.length - sheetNames.length };
  }

  function analyzeSheet(sheetName, ws) {
    var rows = window.XLSX.utils.sheet_to_json(ws, { header: 1, raw: true, defval: null });
    if (rows.length > MAX_ROWS) rows = rows.slice(0, MAX_ROWS);
    rows = rows.map(function (r) { return r.slice(0, MAX_COLS); });

    var headerIdx = -1;
    for (var i = 0; i < rows.length; i++) {
      if (rows[i].some(function (c) { return c !== null && c !== ""; })) { headerIdx = i; break; }
    }
    if (headerIdx === -1) return null;

    var header = rows[headerIdx];
    var colCount = header.length;
    var dataRows = rows.slice(headerIdx + 1);
    while (dataRows.length && isBlankRow(dataRows[dataRows.length - 1])) dataRows.pop();

    var tidiness = [];
    var missing = [];
    var inconsistency = [];

    // Merged cells
    if (ws["!merges"] && ws["!merges"].length) {
      tidiness.push(ws["!merges"].length + " merged cell range" + (ws["!merges"].length > 1 ? "s" : "") + " — these break sorting, filtering and formulas");
    }

    var headerNames = header.map(function (h) { return h === null ? "" : String(h).trim(); });

    var blankHeaderCount = 0;
    headerNames.forEach(function (h) { if (!h) blankHeaderCount++; });
    if (blankHeaderCount) {
      tidiness.push(blankHeaderCount + " column" + (blankHeaderCount > 1 ? "s" : "") + " with a blank header");
    }

    var seen = {};
    headerNames.forEach(function (h) {
      if (!h) return;
      var key = h.toLowerCase();
      seen[key] = (seen[key] || 0) + 1;
    });
    var dupes = Object.keys(seen).filter(function (k) { return seen[k] > 1; });
    if (dupes.length) {
      tidiness.push("Duplicate column headers: " + dupes.join(", "));
    }

    var wsHeaderCount = 0;
    header.forEach(function (h, i) {
      if (typeof h === "string" && h !== h.trim() && h.trim() !== "") wsHeaderCount++;
    });
    if (wsHeaderCount) {
      tidiness.push(wsHeaderCount + " header" + (wsHeaderCount > 1 ? "s" : "") + " with extra spaces");
    }

    var raggedRows = 0;
    dataRows.forEach(function (r) { if (r.length > colCount) raggedRows++; });
    if (raggedRows) {
      tidiness.push(raggedRows + " row" + (raggedRows > 1 ? "s" : "") + " with data beyond the last header column");
    }

    var blankRowCount = 0;
    dataRows.forEach(function (r) { if (isBlankRow(r)) blankRowCount++; });
    if (blankRowCount) {
      tidiness.push(blankRowCount + " blank row" + (blankRowCount > 1 ? "s" : "") + " inside the data — may mean more than one table on this sheet");
    }

    var cleanRows = dataRows.filter(function (r) { return !isBlankRow(r); });

    // Missing data per column
    var blankCols = [];
    for (var c = 0; c < colCount; c++) {
      var blanks = 0;
      cleanRows.forEach(function (r) {
        var v = r[c];
        if (v === undefined || v === null || v === "") blanks++;
      });
      if (blanks > 0) {
        blankCols.push({
          name: headerNames[c] || ("Column " + (c + 1)),
          blanks: blanks,
          pct: cleanRows.length ? Math.round((blanks / cleanRows.length) * 100) : 0
        });
      }
    }
    blankCols.sort(function (a, b) { return b.blanks - a.blanks; });
    if (blankCols.length) {
      var totalBlanks = blankCols.reduce(function (s, b) { return s + b.blanks; }, 0);
      missing.push(totalBlanks + " blank cell" + (totalBlanks > 1 ? "s" : "") + " across " + blankCols.length + " column" + (blankCols.length > 1 ? "s" : ""));
      blankCols.slice(0, 6).forEach(function (b) {
        missing.push('"' + b.name + '": ' + b.blanks + " blank (" + b.pct + "% of rows)");
      });
    }

    // Duplicate rows
    var rowKeys = {};
    cleanRows.forEach(function (r) {
      var key = JSON.stringify(r);
      rowKeys[key] = (rowKeys[key] || 0) + 1;
    });
    var dupeRows = 0;
    Object.keys(rowKeys).forEach(function (k) { if (rowKeys[k] > 1) dupeRows += rowKeys[k]; });
    if (dupeRows) {
      inconsistency.push(dupeRows + " row" + (dupeRows > 1 ? "s" : "") + " that exactly duplicate another row");
    }

    // Mixed types / numbers-as-text / whitespace, per column
    var mixedTypeCols = [];
    var numAsTextCols = [];
    var wsCellCols = [];
    for (var c2 = 0; c2 < colCount; c2++) {
      var types = {};
      var numAsText = 0;
      var wsCells = 0;
      cleanRows.forEach(function (r) {
        var v = r[c2];
        if (v === undefined || v === null || v === "") return;
        if (typeof v === "number") types.number = true;
        else if (typeof v === "boolean") types.boolean = true;
        else if (v instanceof Date) types.date = true;
        else {
          types.text = true;
          if (typeof v === "string") {
            if (v.trim() !== v) wsCells++;
            var t = v.trim();
            if (t !== "" && !isNaN(t) && isFinite(t) && !/^0[0-9]/.test(t)) numAsText++;
          }
        }
      });
      var typeCount = Object.keys(types).length;
      if (typeCount > 1) mixedTypeCols.push(headerNames[c2] || ("Column " + (c2 + 1)));
      if (numAsText > 0) numAsTextCols.push({ name: headerNames[c2] || ("Column " + (c2 + 1)), count: numAsText });
      if (wsCells > 0) wsCellCols.push({ name: headerNames[c2] || ("Column " + (c2 + 1)), count: wsCells });
    }
    if (mixedTypeCols.length) {
      inconsistency.push("Mixed data types in: " + mixedTypeCols.join(", "));
    }
    numAsTextCols.forEach(function (x) {
      inconsistency.push('"' + x.name + '": ' + x.count + " number" + (x.count > 1 ? "s" : "") + " stored as text");
    });
    wsCellCols.forEach(function (x) {
      inconsistency.push('"' + x.name + '": ' + x.count + " cell" + (x.count > 1 ? "s" : "") + " with extra spaces");
    });

    return {
      sheetName: sheetName,
      rowCount: cleanRows.length,
      colCount: colCount,
      tidiness: tidiness,
      missing: missing,
      inconsistency: inconsistency
    };
  }

  function isBlankRow(r) {
    return r.every(function (c) { return c === null || c === undefined || c === ""; });
  }

  // ---------- Rendering ----------

  function renderReport(fileName, report) {
    if (!report.sheets.length) {
      resultsEl.hidden = false;
      resultsEl.innerHTML = '<p class="ehc-empty">No readable data was found in that file.</p>';
      return;
    }

    var totalTidiness = 0, totalMissing = 0, totalInconsistency = 0;
    report.sheets.forEach(function (s) {
      totalTidiness += s.tidiness.length;
      totalMissing += s.missing.length ? 1 : 0;
      totalInconsistency += s.inconsistency.length;
    });
    var totalIssues = totalTidiness + totalMissing + totalInconsistency;

    var html = "";
    html += '<div class="ehc-summary">';
    html += '<div class="ehc-summary__item"><span class="ehc-summary__num">' + report.sheets.length + '</span><span>sheet' + (report.sheets.length > 1 ? 's' : '') + ' checked</span></div>';
    html += '<div class="ehc-summary__item"><span class="ehc-summary__num">' + totalIssues + '</span><span>issue' + (totalIssues !== 1 ? 's' : '') + ' flagged</span></div>';
    html += '</div>';

    html += '<p class="ehc-takeaway">' + takeawayLine(totalIssues) + '</p>';

    report.sheets.forEach(function (s) {
      html += '<details class="ehc-sheet" open>';
      html += '<summary>Sheet: "' + escapeHtml(s.sheetName) + '" — ' + s.rowCount + ' row' + (s.rowCount !== 1 ? 's' : '') + ', ' + s.colCount + ' column' + (s.colCount !== 1 ? 's' : '') + '<svg class="ico" aria-hidden="true"><use href="#ico-chevron"/></svg></summary>';
      html += '<div class="ehc-sheet__body">';
      html += categoryBlock("Untidy format", "ico-alert", s.tidiness);
      html += categoryBlock("Missing data", "ico-alert", s.missing);
      html += categoryBlock("Inconsistencies", "ico-alert", s.inconsistency);
      html += '</div></details>';
    });

    if (report.skippedSheets > 0) {
      html += '<p class="ehc-note">' + report.skippedSheets + ' additional sheet' + (report.skippedSheets > 1 ? 's' : '') + ' in this file ' + (report.skippedSheets > 1 ? 'were' : 'was') + ' not checked (we check up to ' + MAX_SHEETS + ' sheets per file).</p>';
    }

    resultsEl.innerHTML = html;
    resultsEl.hidden = false;
  }

  function categoryBlock(title, icon, items) {
    if (!items.length) {
      return '<div class="ehc-cat ehc-cat--clean"><h4>' + title + '</h4><p>No issues found here.</p></div>';
    }
    var html = '<div class="ehc-cat"><h4>' + title + '</h4><ul class="ehc-cat__list">';
    items.forEach(function (item) {
      html += '<li>' + escapeHtml(item) + '</li>';
    });
    html += '</ul></div>';
    return html;
  }

  function takeawayLine(totalIssues) {
    if (totalIssues === 0) {
      return "Nice — we didn't find any issues in the areas we check. That doesn't rule out everything, but it's a good sign.";
    }
    if (totalIssues <= 3) {
      return "A few small things to clean up — nothing major, but worth a look before this report gets reused.";
    }
    return "This file has enough issues that manually fixing it each cycle is probably costing your team real time. If this is a report you rebuild often, this is exactly what the Automation Sprint is for.";
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
})();
