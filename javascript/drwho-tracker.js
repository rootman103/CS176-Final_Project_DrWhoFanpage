// Google Tag Manager for Doctor Who Fanpage
(function () {
  var GTM_ID = 'GTM-W93WTNXW';

  if (window.__drwhoTrackerLoaded) return;
  window.__drwhoTrackerLoaded = true;

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };

  window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });

  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtm.js?id=' + GTM_ID;
  document.head.appendChild(s);
})();
