/**
 * RSVP and wishes receiver for the wedding of Dasun & Sanjula.
 *
 * Setup:
 * 1. Open the spreadsheet > Extensions > Apps Script and paste this whole file.
 * 2. Choose "setup" in the toolbar and press Run. Allow access when asked.
 *    This creates the "RSVP" and "Wishes" sheets with their headers.
 * 3. Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone.
 * 4. Copy the web app URL (it ends with /exec) into GOOGLE_SCRIPT_URL in src/invitation.ts.
 */

const SPREADSHEET_ID = '1Wxzyo0TOaXRmtJp06wlHdL3wEN1miJSv7byIEvdufQI';
const TIME_ZONE = 'Asia/Colombo';
const MAX_GUESTS = 10;

const SHEETS = {
  rsvp: {
    name: 'RSVP',
    headers: ['Timestamp', 'Name', 'Attending', 'Guest Count', 'Invited As'],
    widths: [160, 220, 110, 110, 260],
  },
  wishes: {
    name: 'Wishes',
    headers: ['Timestamp', 'Name', 'Wish', 'Invited As'],
    widths: [160, 220, 460, 260],
  },
};

// Run once from the Apps Script editor to create both sheets right away.
function setup() {
  getSheet_(SHEETS.rsvp);
  getSheet_(SHEETS.wishes);
}

// Each submission adds one row to RSVP, plus one row to Wishes if a wish was written.
function doPost(e) {
  const lock = LockService.getScriptLock();

  try {
    lock.waitLock(20000);

    const p = (e && e.parameter) || {};
    const name = clean_(p.name, 200);
    const wish = clean_(p.message, 2000);
    const invitedAs = clean_(p.invitedAs, 200);
    if (!name) return json_({ ok: false, error: 'Name is required' });

    const guests = Math.min(MAX_GUESTS, Math.max(0, Math.floor(Number(p.guests) || 0)));
    const timestamp = Utilities.formatDate(new Date(), TIME_ZONE, 'yyyy-MM-dd HH:mm:ss');

    getSheet_(SHEETS.rsvp).appendRow([timestamp, name, guests > 0 ? 'Yes' : 'No', guests, invitedAs]);
    if (wish) getSheet_(SHEETS.wishes).appendRow([timestamp, name, wish, invitedAs]);

    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

// Open the web app URL in a browser to confirm it works. It never returns guest data.
function doGet() {
  setup();
  return json_({ ok: true, message: 'RSVP endpoint is running' });
}

// Returns the sheet, creating it and its header row if they are missing.
function getSheet_(config) {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  const sheet = ss.getSheetByName(config.name) || ss.insertSheet(config.name);

  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, config.headers.length)
      .setValues([config.headers])
      .setFontWeight('bold')
      .setBackground('#5b2380')
      .setFontColor('#ffffff');
    sheet.setFrozenRows(1);
    config.widths.forEach(function (width, i) {
      sheet.setColumnWidth(i + 1, width);
    });
    if (config === SHEETS.wishes) sheet.getRange('C:C').setWrap(true);
  }
  return sheet;
}

// Trims the text and stops values like "=SUM(...)" from being treated as formulas.
function clean_(value, maxLength) {
  const text = String(value || '').trim().slice(0, maxLength);
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
