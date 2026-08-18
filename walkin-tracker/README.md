# Walk-in Tracker

A small Node.js web app that captures a **User ID** and **Subject** from a form
and appends each submission as a new row in a connected Google Sheet.

## How it works

- `server.js` — Express server serving the form and a `POST /api/checkin` endpoint
- `public/` — the check-in form (HTML/CSS/JS)
- `lib/sheets.js` — appends `[timestamp, userId, subject]` to the sheet via the
  Google Sheets API, authenticated with a service account

## Setup

### 1. Create a Google Cloud service account

1. In the [Google Cloud Console](https://console.cloud.google.com/), create (or
   pick) a project and enable the **Google Sheets API**.
2. Go to **IAM & Admin → Service Accounts → Create Service Account**.
3. Create a key for the service account (**Keys → Add Key → JSON**) and
   download it.
4. From the JSON, copy the `client_email` and `private_key` values.

### 2. Share the sheet

1. Create (or open) the Google Sheet you want entries logged to.
2. Share it with the service account's `client_email` as an **Editor**.
3. Copy the sheet ID from its URL:
   `https://docs.google.com/spreadsheets/d/<SHEET_ID>/edit`

### 3. Configure the app

```bash
cp .env.example .env
```

Fill in `.env`:

| Variable | Value |
|---|---|
| `GOOGLE_SHEET_ID` | The sheet ID from step 2 |
| `GOOGLE_SHEET_NAME` | Tab name to append to (default `Sheet1`) |
| `GOOGLE_SERVICE_ACCOUNT_EMAIL` | The service account's `client_email` |
| `GOOGLE_PRIVATE_KEY` | The service account's `private_key` (keep the quotes and `\n` sequences) |
| `PORT` | Port to run on (default `3000`) |

### 4. Install and run

```bash
npm install
npm start
```

Open `http://localhost:3000`, submit a User ID and Subject, and check the
sheet — a new row `[timestamp, userId, subject]` should appear.

## API

`POST /api/checkin`

```json
{ "userId": "abc123", "subject": "General inquiry" }
```

Returns `201 { "ok": true }` on success, or `400`/`502` with an `error`
message on failure.
