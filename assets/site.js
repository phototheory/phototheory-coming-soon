(() => {
  "use strict";

  const footer = document.querySelector("footer") || document.body;
  if (footer.querySelector(".pt-global-footer")) return;

  const extra = document.createElement("section");
  extra.className = "pt-global-footer";
  extra.innerHTML =
    '<div class="pt-footer-column">' +
      '<span class="pt-footer-label">EXPLORE</span>' +
      '<nav class="pt-footer-nav" aria-label="Explore PHOTOTHEORY">' +
        '<a href="/about.html">About</a>' +
        '<a href="/careers.html">Careers</a>' +
        '<a href="/support.html">Help &amp; Support</a>' +
      '</nav>' +
    '</div>';

  const styles = document.createElement("style");
  styles.textContent = [
    ".pt-global-footer{display:flex;justify-content:space-between;align-items:flex-start;gap:36px;padding:30px 0 24px;margin-top:24px;border-top:1px solid rgba(52,72,59,.17);font-family:'DM Sans',Arial,sans-serif}",
    ".pt-footer-column{display:flex;flex-direction:column;gap:13px}",
    ".pt-footer-label{color:#9b886b;font-size:9px;letter-spacing:.18em}",
    ".pt-footer-nav{display:flex;flex-wrap:wrap;gap:20px}",
    ".pt-footer-nav a{color:#77766d;text-decoration:none;font-size:11px;transition:color .2s}",
    ".pt-footer-nav a:hover{color:#34483b}",
    "@media(max-width:650px){.pt-global-footer{flex-direction:column;gap:20px}}"
  ].join("");
  document.head.appendChild(styles);
  footer.appendChild(extra);
})();