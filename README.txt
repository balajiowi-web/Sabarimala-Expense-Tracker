SABARIMALA EXPENSE TRACKER – GOOGLE DRIVE RESTORE UPDATE

This package adds a Restore from Google Drive button to the existing app.
It keeps the existing localStorage key (sabarimala_simple_v1), so existing
browser data is not deliberately cleared or reset.

GITHUB PAGES UPDATE
1. Unzip this package on your computer.
2. Open your GitHub repository: Sabarimala-Expense-Tracker.
3. Upload/replace the files in the repository root with ALL files from this
   folder: index.html, manifest.webmanifest, sw.js, icon-192.png, icon-512.png.
4. Commit the changes and wait for the Pages deployment to finish.
5. Open the app URL. If an old version appears, refresh the page; on iPhone,
   close the installed web app and reopen it after the site has updated.

GOOGLE DRIVE RESTORE
1. Open Reports > Google Drive backup.
2. Enter the same OAuth Client ID already configured for this app if it is
   not already filled in.
3. Click Connect Google Drive and sign in with the Google account that holds
   the backup. If OAuth is in Testing mode, use an account listed as a test user.
4. Click Restore from Google Drive.
5. Confirm the backup date. Restoring replaces the current data on this device.

The app looks for sabarimala-yatra-backup.json created by this app. The Google
Drive access token is temporary; reconnect after a page reload if needed.
Always keep a separate JSON download as a safety copy.
