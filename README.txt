Sabarimala Expense Tracker – Restore Fix

Files in this package: index.html, sw.js, manifest.webmanifest, icon-192.png, icon-512.png.

Publish: upload/replace these files in the root of your GitHub repository and commit. Wait for GitHub Pages deployment to finish.

After deployment: on iPhone, open the site in Safari, refresh it, and if the old version remains, remove the old Home Screen shortcut and reopen the website in Safari before adding it again. On desktop, hard-refresh the page (Ctrl+Shift+R).

JSON restore: Reports > Restore JSON > select the JSON backup downloaded by this app.
Google Drive restore: Reports > Connect Google Drive > authorize the same Google account used for the backup > Restore from Google Drive. Connecting no longer uploads local data automatically, so it cannot silently overwrite the cloud backup before restore.

The app uses localStorage key sabarimala_simple_v1 and preserves the existing data format. Restore replaces the data on the current device, so download a JSON backup first.
