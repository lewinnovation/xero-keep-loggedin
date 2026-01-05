// ==UserScript==
// @name         Xero auto refresher (45 min, reload-aware)
// @namespace    http://tampermonkey.net/
// @version      0.2
// @description  Reload Xero tab if it hasn't been reloaded in 45 minutes
// @match        https://go.xero.com/*
// @match        https://reporting.xero.com/*
// @run-at       document-end
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    const KEY = 'xero_last_refresh_ts';
    const CHECK_INTERVAL_MS = 60 * 1000;       // check every 1 minute
    const MAX_IDLE_MS = 45 * 60 * 1000;        // 45 minutes

    function now() {
        return Date.now();
    }

    // Always update on page load so this load counts as "activity"
    function onPageLoad() {
        const ts = now();
        localStorage.setItem(KEY, String(ts));
    }

    function startMonitor() {
        setInterval(() => {
            try {
                const stored = localStorage.getItem(KEY);
                const nowTs = now();

                // If nothing stored yet, initialise and do nothing else
                if (!stored) {
                    localStorage.setItem(KEY, String(nowTs));
                    return;
                }

                const lastRefresh = parseInt(stored, 10);
                const diff = nowTs - lastRefresh;

                // Only reload if there has been no page reload for >45 minutes
                if (diff > MAX_IDLE_MS) {
                    // Set to now so we don't get stuck in a reload loop
                    localStorage.setItem(KEY, String(nowTs));
                    window.location.reload();
                }
            } catch (e) {
                // In case of any error, at least keep timestamp moving
                localStorage.setItem(KEY, String(now()));
            }
        }, CHECK_INTERVAL_MS);
    }

    onPageLoad();
    startMonitor();
})();
