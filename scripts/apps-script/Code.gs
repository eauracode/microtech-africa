/**
 * MicroTech Africa: applications Sheet web app.
 *
 * The website posts JSON here to add and update application rows. Setup steps are in the README
 * ("Applications Google Sheet"). In short:
 *   1. Create a Google Sheet. Extensions > Apps Script. Paste this file.
 *   2. Project Settings > Script properties: add SHARED_SECRET with a long random value.
 *   3. Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone.
 *   4. Put the web app URL in SHEET_WEBHOOK_URL and the secret in SHEET_WEBHOOK_SECRET.
 *
 * Requests: { secret, action, ... }
 *   append  { row: { "Ref": "...", ... } }                    adds a row (headers created if missing)
 *   update  { ref, fields: {...}, unlessStatus?: "Paid" }     updates a row by Ref; skipped if the
 *                                                             row's Payment status equals unlessStatus
 *   get     { ref }                                           returns the row as an object
 */

var SHEET_NAME = "Applications";
var HEADERS = [
  "Submitted at", "Ref", "Full name", "Email", "Phone", "Location", "Age", "Track", "Laptop",
  "Experience", "Terms agreed", "Payment status", "Checkout ID", "Charge ID", "Amount", "Paid at",
  "Last event ID", "Updated at"
];

function doPost(e) {
  var req;
  try {
    req = JSON.parse(e.postData.contents);
  } catch (err) {
    return json({ ok: false, error: "bad-json" });
  }
  var secret = PropertiesService.getScriptProperties().getProperty("SHARED_SECRET");
  if (!secret || req.secret !== secret) return json({ ok: false, error: "unauthorised" });

  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var sheet = getSheet();
    if (req.action === "append") return json(append(sheet, req.row || {}));
    if (req.action === "update") return json(update(sheet, String(req.ref || ""), req.fields || {}, req.unlessStatus));
    if (req.action === "get") return json(get(sheet, String(req.ref || "")));
    return json({ ok: false, error: "unknown-action" });
  } finally {
    lock.releaseLock();
  }
}

function getSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
  }
  return sheet;
}

function headerIndex(sheet) {
  var head = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
  var map = {};
  for (var i = 0; i < head.length; i++) map[head[i]] = i;
  return map;
}

function findRow(sheet, ref) {
  if (!ref) return -1;
  var col = headerIndex(sheet)["Ref"];
  var last = sheet.getLastRow();
  if (last < 2) return -1;
  var refs = sheet.getRange(2, col + 1, last - 1, 1).getValues();
  for (var i = refs.length - 1; i >= 0; i--) if (refs[i][0] === ref) return i + 2;
  return -1;
}

function append(sheet, row) {
  var idx = headerIndex(sheet);
  var values = new Array(Object.keys(idx).length).fill("");
  for (var k in row) if (idx[k] !== undefined) values[idx[k]] = sanitise(row[k]);
  sheet.appendRow(values);
  return { ok: true };
}

function update(sheet, ref, fields, unlessStatus) {
  var r = findRow(sheet, ref);
  if (r < 0) return { ok: false, error: "not-found" };
  var idx = headerIndex(sheet);
  var width = sheet.getLastColumn();
  var range = sheet.getRange(r, 1, 1, width);
  var values = range.getValues()[0];
  if (unlessStatus && values[idx["Payment status"]] === unlessStatus) return { ok: true, updated: false, status: unlessStatus };
  fields["Updated at"] = new Date().toISOString();
  for (var k in fields) if (idx[k] !== undefined) values[idx[k]] = sanitise(fields[k]);
  range.setValues([values]);
  return { ok: true, updated: true };
}

function get(sheet, ref) {
  var r = findRow(sheet, ref);
  if (r < 0) return { ok: false, error: "not-found" };
  var head = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
  var values = sheet.getRange(r, 1, 1, head.length).getValues()[0];
  var row = {};
  for (var i = 0; i < head.length; i++) row[head[i]] = values[i] instanceof Date ? values[i].toISOString() : String(values[i]);
  return { ok: true, row: row };
}

// Stop applicant text being read as a formula (=, +, -, @ at the start of a cell).
function sanitise(v) {
  var s = v === null || v === undefined ? "" : String(v);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
