# Sabarimala Expense Tracker – Updated

## Update an existing GitHub Pages app
1. Download and extract the ZIP package.
2. Replace the existing app files in the root of your GitHub Pages repository with all files in this package.
3. Commit the changes and wait for the Pages deployment to finish.
4. Open the published URL once in Safari/Chrome while online.
5. Close and reopen the installed home-screen app. If it still shows the old version, remove the home-screen shortcut and add it again from the published site.

## Data preservation
- The app retains the existing localStorage key `sabarimala_simple_v1`; existing browser data should load without a migration.
- Before updating, use Reports → Download backup and keep the JSON file safely.
- Do not clear browser website data or change browser/device if you need the existing local data.

## Features
- Equal sharing across all members.
- Add, edit and delete expenses; compressed receipt photos.
- Member advances with edit/delete.
- Settlement suggestions and paid/pending marking.
- Search, date, member and category filters.
- Daily, category, item, member and Excel reports; text/WhatsApp sharing.
- JSON backup/restore, CSV and Excel exports.
- Offline-capable installable PWA.

## Important notes
- Data remains in the current browser/device. Google Drive backup is a backup, not live multi-device synchronization.
- Advance contributions count toward each member's share. The app displays the total advance pool separately; it does not yet track spending from a shared cash pool as a separate payer.
- Receipt images are resized/compressed before saving, but browser storage is still limited. Download backups regularly.
- Excel export and Google Drive require internet at least for initial library loading/authorization.
