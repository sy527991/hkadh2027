# HKADH2027 Panel Website — Divergent Models, Shared Entities

A static timeline and multilingual Q&A guestbook website for the **HKADH2027 International Conference** panel:
**Divergent Models, Shared Entities: Bibliography, Networks, Texts, and Events in East Asian Historical Sources** (January 22, 2027, 09:00–10:30).

## 1. Google Sheets & Apps Script Setup

A Google Sheet has already been created on `sy527991@gmail.com`:
- **Spreadsheet URL**: https://docs.google.com/spreadsheets/d/1_6aujQ50XDKsV9J2Ofrbd2Ytfjcu2pGtvzqLISBtymU/edit
- **Sheet Name**: `Questions`

To enable live multilingual translation and Google Sheets sync:
1. Open the Google Sheet above.
2. Go to **Extensions → Apps Script**.
3. Replace the default code with the contents of [`apps-script/Code.gs`](apps-script/Code.gs) and click **Save**.
4. *(Optional)* To protect presenter replies with a passcode, open **Project Settings → Script Properties**, add `PRESENTER_PASSCODE`, and set your chosen passcode.
5. Click **Deploy → New deployment**:
   - **Select type**: Web app
   - **Execute as**: `Me (sy527991@gmail.com)`
   - **Who has access**: `Anyone`
6. Authorize the script when prompted and copy the **Web app URL** (`https://script.google.com/macros/s/.../exec`).
7. Paste that URL into `APPS_SCRIPT_URL` in [`js/config.js`](js/config.js).

## 2. Publishing to GitHub Pages

1. Push the contents of `hkadh2027-panel/` to a GitHub repository (or configure GitHub Pages to serve from that folder/branch).
2. Enable **Settings → Pages** in your GitHub repository.
3. Share your GitHub Pages URL with conference attendees!

## 3. How Translation Works

- **Audience → Presenter**: Any question or guestbook comment submitted in English, Chinese, Japanese, Korean, or another language is automatically translated into Korean (`question_ko`) via `LanguageApp.translate` and appended to the `Questions` sheet.
- **Presenter → Audience**: Presenters can reply in Korean either directly in the website's **Presenter Reply** form or in the `reply_ko` column of the Google Sheet. The script automatically translates the reply into English (`reply_en`), Chinese (`reply_zh`), and Japanese (`reply_ja`) so attendees can switch languages on the page.
