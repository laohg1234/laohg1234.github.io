(() => {
    "use strict";
    const ua = navigator.userAgent;
    // MQQBrowser alone can also be the standalone QQ Browser.
    const inApp = /\bMicroMessenger\//i.test(ua) || /(?:^|[\s;(])QQ\/\d/i.test(ua);
    const onGuide = document.currentScript.dataset.page === "guide";
    if (onGuide === inApp) return;

    const target = new URL(onGuide ? "./" : "./open-in-browser.html", location.href);
    target.search = location.search;
    target.hash = location.hash;
    location.replace(target.href);
})();
