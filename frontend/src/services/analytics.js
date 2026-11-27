// Page views and events in Matomo, with the standard _paq queue and the matomo.js script.
// The settings are in const.js; without a MATOMO_URL, and in development, every call does nothing.
import { MATOMO_SITE_ID, MATOMO_URL } from '@/const.js';

let isEnabled = false;
let lastUrl = null;

function push(command) {
    if (isEnabled) {
        window._paq.push(command);
    }
}

export function initAnalytics() {
    if (!MATOMO_URL || import.meta.env.DEV) {
        return;
    }

    const base = MATOMO_URL.endsWith('/') ? MATOMO_URL : `${MATOMO_URL}/`;

    window._paq = window._paq || [];
    isEnabled = true;

    push(['enableLinkTracking']);
    push(['setTrackerUrl', `${base}matomo.php`]);
    push(['setSiteId', String(MATOMO_SITE_ID)]);

    const script = document.createElement('script');
    script.async = true;
    script.src = `${base}matomo.js`;
    document.head.appendChild(script);
}

export function trackEvent(category, action, name = null) {
    push(name === null ? ['trackEvent', category, action] : ['trackEvent', category, action, name]);
}

export function trackPageView(url, title) {
    // The same page again (for example when only the data changed) is not a new view
    if (url === lastUrl) {
        return;
    }

    // The first view keeps document.referrer, later ones come from the page before
    if (lastUrl) {
        push(['setReferrerUrl', lastUrl]);
    }

    push(['setCustomUrl', url]);
    push(['setDocumentTitle', title]);
    push(['trackPageView']);
    lastUrl = url;
}