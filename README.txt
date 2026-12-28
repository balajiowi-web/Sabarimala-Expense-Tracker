SABARIMALA YATRA EXPENSE TRACKER – VIEW & SHARE (FIXED)

This package fixes a JavaScript syntax error that stopped the app script from running.
The service worker cache version was also increased to v2 so installed PWAs can fetch the corrected app files.

View tab:
- Member-wise: choose a member and view their contributions and transactions.
- Category-wise: choose a category and view its total and transactions.
- All expenses: view all transactions.
- Send as text: opens the device share menu when supported.
- WhatsApp: opens WhatsApp with the message prefilled.
- Download .txt: downloads a plain text report.

Update:
1. Download and extract this ZIP.
2. Upload all five files to the root of your GitHub Pages repository, replacing existing files:
   index.html, manifest.webmanifest, sw.js, icon-192.png, icon-512.png.
3. Commit and wait for GitHub Pages deployment.
4. On iPhone, open the published website in Safari while online once. Close the installed app completely and reopen it.
5. If it still shows the old version, remove the home-screen shortcut and add it again from Safari.

Keep a JSON backup before updating. Existing app data uses the same local storage key and should remain on the same device/browser.
