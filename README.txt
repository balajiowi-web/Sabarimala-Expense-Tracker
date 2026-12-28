Sabarimala Expense Tracker – Restore Fix

Files in this package: index.html, sw.js, manifest.webmanifest, icon-192.png, icon-512.png.

Publish: upload/replace these files in the root of your GitHub repository and commit. Wait for GitHub Pages deployment to finish.

After deployment: on iPhone, open the site in Safari, refresh it, and if the old version remains, remove the old Home Screen shortcut and reopen the website in Safari before adding it again. On desktop, hard-refresh the page (Ctrl+Shift+R).

JSON restore: Reports > Restore JSON > select the JSON backup downloaded by this app.
Google Drive restore: Reports > Connect Google Drive > authorize the same Google account used for the backup > Restore from Google Drive. Connecting no longer uploads local data automatically, so it cannot silently overwrite the cloud backup before restore.

The app uses localStorage key sabarimala_simple_v1 and preserves the existing data format. Restore replaces the data on the current device, so download a JSON backup first.


Automatic backup update (v5): Each saved entry is first stored locally and marked as pending. If online and Google Drive is connected, the latest full backup is uploaded immediately. If offline, it remains queued and uploads when the app detects the connection returning. If the app was closed/reloaded and Google authorization is no longer active, reopen the app and reconnect Google Drive; pending data is preserved. When reconnecting with pending local changes, the app asks before uploading so it does not overwrite a Drive backup that you intended to restore. Restoring JSON or Drive data clears the pending flag to avoid accidentally uploading over the restored data.


VERSION 6 - QUICK ADD
- Added a Quick Add field at the top of the Add expense tab.
- Entry format: Member name + amount + description (example: Rajesh 100 ghee).
- The app matches the longest existing member name, extracts the amount and description, and suggests a category from the existing category list.
- Review the preview and category, then tap Add expense or press Enter.
- Quick Add uses the same local save and Google Drive backup queue as normal expense entry.
- Service worker cache updated to v6 so installed PWAs can fetch the new app files.

Category suggestion is keyword-based. If a description is ambiguous or unmatched, it defaults to Miscellaneous. The category can be changed in the Quick Add category selector before saving.


VERSION 7 - SMART QUICK ADD
- Member matching works regardless of word order: "100 ghee Rajesh Kumar", "ghee 100 Kumar Rajesh", and "Rajesh 100 ghee".
- Recognizes partial member-name words (for example, "Raj 100 ghee") and one-character typos in longer words.
- Displays full-name suggestions when the entry could match more than one member; tap the correct member.
- Amount, member, description and category are previewed before saving.
- Press Enter on a computer or Go/Done on the mobile keyboard to add a clear, unambiguous entry in one action.
- The input is cleared and focused after saving for fast consecutive entry.
- Service worker cache updated to v7.

The parser runs locally in the browser; no expense text is sent to an AI service. Ambiguous member matches require selecting the intended full name to prevent assigning an expense to the wrong person.
