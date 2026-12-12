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
document.addEventListener("DOMContentLoaded", () => {
  const nav = document.querySelector(".site-nav");
  if (nav) {
    nav.style.position = "fixed";
    nav.style.top = "0";
    nav.style.left = "0";
    nav.style.width = "100%";
    nav.style.zIndex = "1000";
  }

  let footer = document.getElementById("site-footer");

  if (!footer) {
    footer = document.createElement("footer");
    footer.id = "site-footer";
    document.body.appendChild(footer);
  }

  footer.innerHTML =
    '<p>Contents of this website are based on information from ' +
    '<a href="https://en.wikipedia.org/wiki/Doctor_Who" target="_blank" rel="noopener noreferrer">' +
    "Wikipedia</a>.</p>";
});