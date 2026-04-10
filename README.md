# Amma Health Tracker (static + Google Sheets)

Two static pages hosted on GitHub Pages:
- `form.html`: daily log (your mother uses this)
- `index.html`: dashboard (you monitor trends)

Backend is a Google Sheet, written via a Google Apps Script Web App. The dashboard reads the Sheet via a published CSV URL.

## 1) Create the Google Sheet

Create a new Google Sheet with a header row using **this exact column order**:

1. `Timestamp`
2. `Blood Sugar`
3. `Sleep Start`
4. `Sleep End`
5. `Sleep Hours`
6. `Snacks`
7. `Note`

Tip: keep the first tab named something like `Logs` (optional).

## 2) Create the Apps Script

In the Google Sheet:
- **Extensions → Apps Script**
- Delete any starter code
- Paste the contents of `Code.gs` from this repo

Optional:
- If you want to force a specific sheet tab, set `SHEET_NAME` at the top of `Code.gs`. Otherwise it uses the active sheet.

## 3) Deploy as a Web App (for `form.html` submission)

In Apps Script:
- **Deploy → New deployment**
- Select type: **Web app**
- **Execute as**: *Me*
- **Who has access**: *Anyone*
- Deploy, then copy the **Web app URL**

## 4) Paste the Web App URL into `form.html`

Open `form.html` and set:
- `APPS_SCRIPT_WEB_APP_URL = "..."` (near the bottom in the `<script>` block)

## 5) Publish the Sheet as CSV (for `index.html` dashboard)

In Google Sheets:
- **File → Share → Publish to web**
- Choose the correct sheet tab (the one with the data)
- Format: **Comma-separated values (.csv)**
- Publish, then copy the published **CSV URL**

Important: the published CSV must include the header row with the exact column names.

## 6) Paste the CSV URL into `index.html`

Open `index.html` and set:
- `PUBLISHED_CSV_URL = "..."` (near the bottom in the `<script>` block)

## 7) Push to GitHub and enable GitHub Pages

Create a new GitHub repo containing:
- `index.html`
- `form.html`

(You can also keep `README.md` and `Code.gs` in the repo; they don’t affect the site.)

Then enable GitHub Pages:
- Repo **Settings → Pages**
- Source: **Deploy from a branch**
- Branch: `main` (or `master`) / root

Your dashboard will be at:
- `https://<username>.github.io/<repo>/`

And the form will be at:
- `https://<username>.github.io/<repo>/form.html`

## 8) Share the `form.html` link with your mother

That’s it—no login required. Anyone with the link can submit, so keep it private.

## Troubleshooting

### Form submit fails (CORS / permissions)
- Confirm Apps Script deployment access is **Anyone**.
- If you redeploy, you may get a new URL—update `APPS_SCRIPT_WEB_APP_URL`.
- Confirm your Apps Script project is bound to the correct Sheet.

### Dashboard says missing columns
- Your Sheet header row must match exactly:
  - `Timestamp`, `Blood Sugar`, `Sleep Start`, `Sleep End`, `Sleep Hours`, `Snacks`, `Note`
- Republish the CSV after changing the header.

### Dashboard won’t load CSV
- Make sure the “Publish to web” link is the **CSV** link, not the normal Sheet URL.
- Some browsers cache aggressively—hard refresh, or the page already uses `cache: "no-store"`.

## Notes
- Dashboard date grouping (“today”, “hours ago”) uses the **viewer’s device local timezone**.
- Sleep is logged as **Sleep Start** + **Sleep End** times, and `Sleep Hours` is computed by the form (handles crossing midnight).
