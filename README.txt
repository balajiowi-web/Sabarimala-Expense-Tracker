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


Version 8 dashboard updates:
- Quick Add is displayed at the top of the Dashboard.
- Member names are clickable in the dashboard summary, settlement, member list, advance list, and member/category/all-expense views.
- Selecting a member opens the Dashboard member expense detail with date, description, category, remarks, receipt link, and a total at the bottom.
- Service worker cache version updated to v8.


Version 9 – Expense totals in every list
- Added a total row at the bottom of member-specific expense lists.
- Added a total row at the bottom of category-specific expense lists.
- Added a filtered total row at the bottom of All Expenses. The amount recalculates from the records currently visible after search, date, member, and category filters.
- Added ending totals to item-wise, category-wise, daily, and dashboard category expense summaries.
- Service worker cache version updated to v9.

Version 10 updates:
- Member-wise View includes All Members and individual member choices.
- Category-wise View includes All Categories and individual category choices.
- Selecting a member/category filters the list in place and shows the matching total at the bottom.
- Clicking a payer name or category in the View tables filters that view without sending you to the Dashboard.
- All Expenses table payer names and category names now apply their matching filters in place.


VERSION 11 UPDATE
- Member-wise, Category-wise and All expenses view buttons reset their own selection and filters to the all-items view when opened.
- Dashboard member-wise summary includes a group total row.
- Removed the always-visible settlement summary from Dashboard.
- Added Generate Final Financial Settlement, with expense totals, advances, member contributions, equal shares, amounts to pay/receive, suggested transfers, category totals, and advance details.
- Settlement logic counts each member's recorded expenses paid plus advances toward their equal share. Avoid recording common-fund expenses as an individual's personal payment if the same money was already counted as that person's advance.


VERSION 12 UPDATE
- Added a separate Advance Received button on the Dashboard. It opens the advance entry form and advance history.
- Added a separate Repay Suggestions button on the Dashboard. It shows who should pay whom and the suggested amount, based on member expenses paid plus advances compared with each member's equal share.
- The repayment suggestions are informational and do not mark payments as completed.
- Preserved the existing localStorage database key so existing device data remains available.


VERSION 13 UPDATE
- Moved Advance Received into the Add expense section, beside Save expense. The button opens the advance form there.
- Moved Generate Statement into Reports. The statement includes expenses, advances, member contributions, equal shares, dues, and suggested transfers.
- Added a dashboard action to suggest who pays whom. Each suggested transfer can be marked as settled after the payment is actually completed. Pending and settled amounts are shown separately.
- Settlement confirmations are saved locally in the existing database.
- Service worker cache updated to v13.


VERSION 14 UPDATE
- Added an Advance Received summary card to the Dashboard. It lists the recorded advances by date and member and displays the total received. The Record an advance button opens the existing advance-entry form.
- Added a PDF/print option to the generated Final Financial Statement in Reports. It opens a clean A4 print view; choose Save as PDF in the browser print dialog. On iPhone/iPad, use the print preview and Share > Save to Files to save a PDF.
- Updated service worker cache to v14. Existing localStorage key and data format are preserved.

VERSION 15 UPDATE
- Added a dedicated Advance Received navigation tab immediately after Dashboard.
- The Advance Received tab contains the advance entry form, complete advance history, member details, and total advances received.
- The Dashboard's Record an advance action now opens the dedicated Advance Received tab.
- Removed the Advance Received action from the Add Expense form; Add Expense is now focused on expense entry.
- Added a Back to Dashboard action in the Advance Received tab.
- Preserved the existing localStorage database key and advance data structure.
- Updated service worker cache to v15 so installed PWAs can fetch the new navigation and screen.


VERSION 17 UPDATE
- Added separate category-wise PDF exports in Reports. Every category with recorded expenses has its own Download PDF and Share PDF actions.
- Each category PDF includes transaction date, expense description, payer, amount, remarks where recorded, transaction count, and that category's total.
- Download creates a PDF file directly. Share uses the device's native file-sharing sheet when supported; otherwise it downloads the PDF so it can be attached manually.
- PDF generation is built into the app and does not require an online PDF library.
- Preserved the existing localStorage database key and data format. Service worker cache updated to v17.


VERSION 18 UPDATE
- Dashboard category names are clickable. Selecting a category opens View > All Expenses filtered to that category. Other filters are cleared so the selected category is shown by itself.
- Reports now provides two consolidated PDF options: Item-wise Totals and Category-wise Totals. Each report has separate Download PDF and Share PDF actions.
- The PDFs include each item/category total, transaction counts, and grand total.
- Existing localStorage database key is unchanged.


Version 19 update: Expense item names in Member-wise, Category-wise and All Expenses views are clickable. Selecting an item opens All Expenses filtered to that exact expense item, with a recalculated total. A Clear item filter control restores the full list. Service worker cache version updated to v19.


VERSION 20 UPDATE
- Removed the repayment suggestion panel from the Dashboard. Account settlement is now part of Reports > Generate Financial Statement.
- The generated statement includes who pays whom, amounts, pending/settled status, settlement dates, outstanding total, and completed settlement total.
- Marking a transfer as settled records the completed transfer and applies it to remaining member balances, so the next settlement calculation shows only outstanding dues.
- Moved the Advance Received summary to the bottom of the Dashboard.
- Quick Add recognises the words “today” and “yesterday”, removes them from the expense description, and saves the correct local calendar date. Other Quick Add entries default to today.
- Updated the app header to “Sabarimala Yatra Expense Tracker” with “Ananda Iyyappan” and a devotional Lord Ayyappa image. Updated app icon and PWA name.
- Preserved the existing localStorage key sabarimala_simple_v1 and existing expense/advance data structure. Service worker cache updated to v20.


Version 21 updates: Added a dedicated Settlement tab beside View. Pending who-pays-whom suggestions and Mark as Settled actions are managed in that tab; Reports retain a read-only settlement section for the final statement. The Ayyappa header image is embedded directly in index.html so it displays reliably on GitHub Pages and installed PWAs. Service worker cache updated to v21.
\n\nVersion 23: Added an explanation beside each pending and completed settlement transfer, showing how the payer's contribution compares with their equal share and why the recipient is due to receive funds. The same explanation is included in the generated final statement PDF and text export.\n
Version 24: Settlement tab and generated final statement now explain each transfer by showing how far the payer remains below the equal share and how far the recipient remains above the equal share, after completed transfers are accounted for.


VERSION 25 – VIEW ITEM FILTER FIX
- Clicking an expense item (for example, Petrol) from Member-wise, Category-wise, or All Expenses opens the All Expenses list filtered to that item across all members and categories.
- Item matching is case-insensitive and ignores leading/trailing or repeated spaces (Petrol, PETROL and " petrol " match).
- The filtered list shows matching transactions, transaction count and filtered total. Other filters are cleared when an item is selected.
- Clear Item Filter restores the complete expense list.
- Service worker cache updated to v25. Existing localStorage database key is unchanged.


Version 26 update:
- Expense-item filters normalize Unicode, trim/collapse spaces, and compare using lowercase text.
- Clicking Petrol matches Petrol, petrol, PETROL, and other capitalization variants across all members.
- Service-worker cache bumped to v26.

Version 27 is based directly on the v26 application. The only application change is a hardened Add Member routine with a browser-compatible ID fallback, duplicate-name validation, storage verification, and resilient list refresh. The service-worker cache was advanced to v27.
\nVersion 28 navigation update: member, category and expense links open the View results tab and scroll it into view automatically.\n
Version 29 QA fixes: restored the missing filtered-results navigation helper; fixed expense-name whitespace normalization; member/category links now open the filtered All Expenses results screen; all new record IDs have a secure-context-compatible fallback.

QA review notes (v29): repaired missing filtered-results navigation function; corrected whitespace normalization in item filters; member/category/item links now navigate to the All Expenses results and scroll into view; member/category selections clear prior filters; added category auto-selection to the detailed Add Expense form; added ID fallback for expense, quick-add, advance and settlement records; checked static DOM IDs, manifest, service-worker asset list, and JavaScript syntax.
View layout: consolidated to one All Expenses results screen; the separate Member-wise and Category-wise sub-view controls are hidden. Tapping member, category or expense links applies the corresponding filter and opens the results directly.

VERSION 30 - VISUAL DASHBOARD UPDATE
- Reworked the Dashboard into visual panels for member balances, the 10 most recent expenses, and advance received.
- Member balances show paid plus advances, equal share, and net balance per member.
- Removed the category summary from the Dashboard only; category data and reporting elsewhere in the app are unchanged.
- Kept Quick Add, member details, advance entry, expense records, settlement, reports, backup/restore, and all existing data structures.
- Preserved localStorage key sabarimala_simple_v1. Existing expense and member data remain in the same browser storage.
- Service worker cache updated to sabarimala-pwa-v30.


Release v31 (29 Dec 2026)
- Fixed dashboard View all expenses navigation using a shared tab-navigation function.
- Added a dashboard shortcut to open the full Add Expense form.
- Kept Quick Add validation and save behaviour.
- Improved mobile spacing, button tap targets, sticky navigation and horizontally scrollable summary tables.
- Preserved localStorage key sabarimala_simple_v1 and existing record format.


Version 35 update: PDF summary reports now include the Ayyappa image at the top and use a two-column ledger layout (Description and Total). Transaction-count column removed.

VERSION 45 - MOBILE VIEW ALIGNMENT AND PAYMENT TYPE
- Improved mobile View page layout to prevent text, cards, filters and action buttons from overlapping.
- Restored the earlier compact system font sizing on mobile while keeping readable controls.
- Added a Payment Type dropdown to Add Expense: Cash, UPI, Bank Transfer, Debit Card, Credit Card and Other.
- Saved payment type with each expense and restored it when editing an expense. Older entries without a payment type display as —; quick-added expenses default to Cash.
- Added payment type to View tables and printable View statements.
- Changed View text-download actions to Print / Save PDF for member, category and all-expense views.
- Reordered Dashboard panels: Recent 10 expenses, Member balances, then Advance received.
- Preserved existing localStorage key sabarimala_simple_v1. Service worker cache updated to v45.
