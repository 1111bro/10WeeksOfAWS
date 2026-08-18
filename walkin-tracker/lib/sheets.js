const { google } = require('googleapis');

function getAuth() {
  const privateKey = (process.env.GOOGLE_PRIVATE_KEY || '').replace(/\\n/g, '\n');

  return new google.auth.JWT(
    process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
    null,
    privateKey,
    ['https://www.googleapis.com/auth/spreadsheets']
  );
}

async function appendCheckIn({ userId, subject }) {
  const auth = getAuth();
  const sheets = google.sheets({ version: 'v4', auth });
  const sheetName = process.env.GOOGLE_SHEET_NAME || 'Sheet1';

  await sheets.spreadsheets.values.append({
    spreadsheetId: process.env.GOOGLE_SHEET_ID,
    range: `${sheetName}!A:C`,
    valueInputOption: 'USER_ENTERED',
    requestBody: {
      values: [[new Date().toISOString(), userId, subject]],
    },
  });
}

module.exports = { appendCheckIn };
