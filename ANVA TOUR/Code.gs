const SPREADSHEET_ID = "1R_NaQ6hLgg8WCvXw7Cr8FJD9--89F3Gk4rUHIP2bg6o";

/**
 * Entry point – serves the web app.
 */
function doGet() {
  return HtmlService
    .createTemplateFromFile("Index")
    .evaluate()
    .setTitle("ANVA E-Sport Tournament")
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

/**
 * Server-side include helper used by <?!= include('File') ?> tags.
 */
function include(filename) {
  return HtmlService.createHtmlOutputFromFile(filename).getContent();
}

/**
 * Returns all tournament data in one call to minimise round-trips.
 */
function getTournamentData() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);

  return {
    teams:     getSheetData(ss, "TEAMS"),
    bracket:   getSheetData(ss, "BRACKET"),
    matches:   getSheetData(ss, "MATCHES"),
    schedule:  getSheetData(ss, "SCHEDULE"),
    standings: getSheetData(ss, "STANDINGS"),
    stats:     getSheetData(ss, "STATS"),
    stream:    getStreamUrl(ss)
  };
}

/**
 * Reads a named sheet and returns an array of row objects keyed by header row.
 * Returns [] if the sheet doesn't exist or has no data rows.
 */
function getSheetData(ss, name) {
  const sheet = ss.getSheetByName(name);
  if (!sheet) return [];

  const values = sheet.getDataRange().getValues();
  if (values.length <= 1) return [];

  const headers = values[0];
  return values.slice(1).map(row => {
    const obj = {};
    headers.forEach((h, i) => { obj[h] = row[i]; });
    return obj;
  });
}

/**
 * Reads the STREAM sheet for the active YouTube embed URL.
 * Expects columns: Active (TRUE/FALSE), URL
 */
function getStreamUrl(ss) {
  const sheet = ss.getSheetByName("STREAM");
  if (!sheet) return "";

  const values = sheet.getDataRange().getValues();
  if (values.length <= 1) return "";

  const headers = values[0];
  const activeIdx = headers.indexOf("Active");
  const urlIdx    = headers.indexOf("URL");

  for (let i = 1; i < values.length; i++) {
    if (values[i][activeIdx] === true || String(values[i][activeIdx]).toUpperCase() === "TRUE") {
      return values[i][urlIdx] || "";
    }
  }
  return "";
}