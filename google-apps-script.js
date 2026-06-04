// ═══════════════════════════════════════════════════════════════════════════
// GOOGLE APPS SCRIPT — Systec HMI Inquiry Form Backend
// ═══════════════════════════════════════════════════════════════════════════
//
// SETUP STEPS:
//  1. Go to https://script.google.com  → New Project
//  2. Paste this entire file
//  3. Run setupSheet() once (creates the sheet with headers)
//  4. Deploy → New Deployment → Web App
//     - Execute as: Me
//     - Who has access: Anyone
//  5. Copy the Web App URL → paste into js/app.js GOOGLE_SCRIPT_URL
// ═══════════════════════════════════════════════════════════════════════════

const SHEET_NAME  = "Inquiries";
const NOTIFY_EMAIL = "your@email.com"; // ← change to your email

// ── Create sheet with headers on first run ──────────────────────────────────
function setupSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME);

  const headers = [
    "Timestamp", "Date (Local)", "Name", "Company", "Email", "Phone",
    "Country", "Product Interest", "Message", "Source URL", "Status"
  ];

  sheet.getRange(1, 1, 1, headers.length).setValues([headers]);

  // Format header row
  const headerRange = sheet.getRange(1, 1, 1, headers.length);
  headerRange.setBackground("#0F172A");
  headerRange.setFontColor("#FFFFFF");
  headerRange.setFontWeight("bold");

  // Set column widths
  sheet.setColumnWidth(1, 180); // Timestamp
  sheet.setColumnWidth(2, 120); // Date
  sheet.setColumnWidth(3, 150); // Name
  sheet.setColumnWidth(4, 160); // Company
  sheet.setColumnWidth(5, 200); // Email
  sheet.setColumnWidth(6, 140); // Phone
  sheet.setColumnWidth(7, 120); // Country
  sheet.setColumnWidth(8, 180); // Product
  sheet.setColumnWidth(9, 300); // Message
  sheet.setColumnWidth(10, 200); // Source
  sheet.setColumnWidth(11, 100); // Status

  sheet.setFrozenRows(1);
  Logger.log("Sheet setup complete: " + sheet.getUrl());
}

// ── Handle POST requests from the webapp ────────────────────────────────────
function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    appendRow(data);
    sendNotification(data);
    return ContentService
      .createTextOutput(JSON.stringify({ status: "ok" }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: "error", message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// ── Handle GET requests (for testing) ───────────────────────────────────────
function doGet(e) {
  return ContentService
    .createTextOutput(JSON.stringify({ status: "ok", message: "Systec HMI Inquiry API is running" }))
    .setMimeType(ContentService.MimeType.JSON);
}

// ── Write row to sheet ───────────────────────────────────────────────────────
function appendRow(data) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    setupSheet();
    sheet = ss.getSheetByName(SHEET_NAME);
  }

  const now = new Date();
  const localDate = Utilities.formatDate(now, "Asia/Bangkok", "yyyy-MM-dd HH:mm");

  const row = [
    data.timestamp || now.toISOString(),
    localDate,
    data.name     || "",
    data.company  || "",
    data.email    || "",
    data.phone    || "",
    data.country  || "",
    data.product  || "",
    data.message  || "",
    data.source   || "",
    "New"
  ];

  sheet.appendRow(row);

  // Alternate row color
  const lastRow = sheet.getLastRow();
  if (lastRow % 2 === 0) {
    sheet.getRange(lastRow, 1, 1, row.length).setBackground("#F8FAFC");
  }
}

// ── Send email notification ──────────────────────────────────────────────────
function sendNotification(data) {
  const subject = `[Systec HMI] New inquiry from ${data.name || "Unknown"} — ${data.company || ""}`;

  const body = `
New inquiry received from your HMI Product Catalog.

━━━━━━━━━━━━━━━━━━━━━━━━━━━
 CONTACT DETAILS
━━━━━━━━━━━━━━━━━━━━━━━━━━━
Name:     ${data.name}
Company:  ${data.company}
Email:    ${data.email}
Phone:    ${data.phone || "—"}
Country:  ${data.country || "—"}

━━━━━━━━━━━━━━━━━━━━━━━━━━━
 INQUIRY DETAILS
━━━━━━━━━━━━━━━━━━━━━━━━━━━
Product:  ${data.product}
Message:
${data.message}

━━━━━━━━━━━━━━━━━━━━━━━━━━━
Source: ${data.source}
Time:   ${new Date().toLocaleString("en-US", { timeZone: "Asia/Bangkok" })}

View all inquiries in Google Sheets:
${SpreadsheetApp.getActiveSpreadsheet().getUrl()}
`;

  try {
    MailApp.sendEmail({
      to: NOTIFY_EMAIL,
      subject: subject,
      body: body
    });
  } catch (e) {
    Logger.log("Email notification failed: " + e.toString());
  }
}
