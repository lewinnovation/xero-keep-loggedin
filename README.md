# Xero Tampermonkey Auto-Refresh

Keep your Xero session alive by auto-refreshing the tab every 45 minutes via a Tampermonkey userscript.

## Files
- Userscript: [xero-auto-refresh.js](xero-auto-refresh.js#L1-L59)

## Install Tampermonkey
**Brave (recommended)**
1. Open Brave.
2. Go to the Tampermonkey listing on the Chrome Web Store: https://chromewebstore.google.com/detail/dhdgffkkebhmkfjojejmpbldmpobfkfo
3. Click Add to Brave → Add extension.
4. Pin Tampermonkey from the extensions menu for quick access.

**Chrome**
1. Open Chrome.
2. Visit the same listing: https://chromewebstore.google.com/detail/dhdgffkkebhmkfjojejmpbldmpobfkfo
3. Click Add to Chrome → Add extension.
4. Pin Tampermonkey if you want it in the toolbar.

## Add the Xero auto-refresh script
1. Click the Tampermonkey icon → Dashboard → + (Create a new script).
2. Delete the template and paste the contents of [xero-auto-refresh.js](xero-auto-refresh.js#L1-L59).
3. Ensure the matches cover your Xero domains (included in the file):
   - https://go.xero.com/*
   - https://reporting.xero.com/*
4. Save (Ctrl/Cmd+S) and confirm the script toggle is on.

## If the script is not running
1. In Tampermonkey, open **Settings** → set **Config mode** to **Advanced** to unlock troubleshooting options.
2. In the same Settings page, set **Logging level** to **Debug** so messages appear in the browser DevTools console.
3. In Chrome/Brave extensions settings for Tampermonkey, set **Allow this extension to read and change site data** to **On all sites** (or at least on xero.com). Make sure the extension toggle itself is enabled.
4. Right-click the Tampermonkey icon → **Manage extension** → ensure **Allow access to file URLs / Allow user scripts** (wording varies) is enabled, then reload the Xero tab.
4. Re-open the Xero tab and check the Tampermonkey icon: a small badge number should appear (usually `1`) when the userscript matches the page. If it shows `0`, the script did not match; re-check the `@match` entries above.
5. To verify activity, leave the Xero tab open and come back after ~45 minutes; the tab should have auto-refreshed. You can also open DevTools → Console to see any debug messages.

## Test
1. Sign in to Xero.
2. Confirm the script is enabled in Tampermonkey.
3. Leave the tab idle; after 45 minutes without a reload, it should auto-refresh to keep the session active.

## Notes
- Keep permissions narrow; limit matches to Xero domains only.
- If Brave Shields interfere, allow all cookies and scripts for Xero, then reload.
- Disable the script from the Tampermonkey icon whenever you do not need it.

## Repository
Initialized as a git repository so you can track changes to the userscript and docs.
