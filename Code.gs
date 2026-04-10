/* Google Apps Script - copy/paste into the Script Editor (Code.gs)
 *
 * Sheet columns (exact order):
 * Timestamp | Blood Sugar | Sleep Start | Sleep End | Sleep Hours | Snacks | Note
 */

const SHEET_NAME = ""; // optional: set to a specific tab name. Leave "" to use the active sheet.

function doGet(e) {
  return jsonResponse({ status: "ok" });
}

function doOptions(e) {
  // Note: Apps Script ContentService outputs don't support setting custom headers
  // in many runtimes, so true CORS headers may not be possible here.
  return textResponse("");
}

function doPost(e) {
  try {
    const raw = (e && e.postData && e.postData.contents) ? e.postData.contents : "";
    const data = raw ? JSON.parse(raw) : {};

    const bloodSugar = toNumber(data.bloodSugar);
    const sleepStart = asTrimmedString(data.sleepStart);
    const sleepEnd = asTrimmedString(data.sleepEnd);
    const sleepHours = toNumber(data.sleepHours);
    const snacks = asTrimmedString(data.snacks);
    const note = asTrimmedString(data.note || "");

    const missing = [];
    if (!(bloodSugar > 0)) missing.push("bloodSugar");
    if (!sleepStart) missing.push("sleepStart");
    if (!sleepEnd) missing.push("sleepEnd");
    if (!(sleepHours > 0)) missing.push("sleepHours");
    if (!snacks) missing.push("snacks");

    if (missing.length) {
      return jsonResponse({ success: false, error: "Missing/invalid fields", missing: missing });
    }

    const sheet = getTargetSheet_();
    sheet.appendRow([new Date(), bloodSugar, sleepStart, sleepEnd, sleepHours, snacks, note]);

    return jsonResponse({ success: true });
  } catch (err) {
    return jsonResponse({ success: false, error: String(err && err.message ? err.message : err) });
  }
}

function getTargetSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  if (SHEET_NAME && ss.getSheetByName(SHEET_NAME)) return ss.getSheetByName(SHEET_NAME);
  return ss.getActiveSheet();
}

function asTrimmedString(v) {
  if (v === null || v === undefined) return "";
  return String(v).trim();
}

function toNumber(v) {
  const n = Number(v);
  return Number.isFinite(n) ? n : NaN;
}

function jsonResponse(obj) {
  const out = ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
  return out;
}

function textResponse(text) {
  const out = ContentService
    .createTextOutput(String(text || ""))
    .setMimeType(ContentService.MimeType.TEXT);
  return out;
}
