(() => {
  "use strict";
  const languageStoreKey = "phototheory-language";
  const footer = document.querySelector("footer") || document.body;
  const extra = document.createElement("section");
  extra.className = "pt-global-footer";
  extra.setAttribute("data-no-translate", "true");
  extra.innerHTML =
    '<div class="pt-footer-column">' +
      '<span class="pt-footer-label">EXPLORE</span>' +
      '<nav class="pt-footer-nav" aria-label="Explore PHOTOTHEORY">' +
        '<a href="/about.html">About</a><a href="/careers.html">Careers</a><a href="/support.html">Help &amp; Support</a>' +
      '</nav>' +
    '</div>' +
    '<div class="pt-language-column">' +
      '<label class="pt-footer-label" for="pt-language-select">LANGUAGE</label>' +
      '<select id="pt-language-select" aria-label="Choose website language"><option value="en">English</option></select>' +
      '<p class="pt-translation-note">Machine translation may not be exact. The English version is the reference.</p>' +
      '<p class="pt-language-status" role="status" aria-live="polite">Loading available languages…</p>' +
    '</div>';

  const styles = document.createElement("style");
  styles.textContent = [
    ".pt-global-footer{display:flex;justify-content:space-between;align-items:flex-start;gap:36px;padding:30px 0 24px;margin-top:24px;border-top:1px solid rgba(52,72,59,.17);font-family:'DM Sans',Arial,sans-serif}",
    ".pt-footer-column,.pt-language-column{display:flex;flex-direction:column;gap:13px}",
    ".pt-footer-label{color:#9b886b;font-size:9px;letter-spacing:.18em}",
    ".pt-footer-nav{display:flex;flex-wrap:wrap;gap:20px}",
    ".pt-footer-nav a{color:#77766d;text-decoration:none;font-size:11px;transition:color .2s}",
    ".pt-footer-nav a:hover{color:#34483b}",
    "#pt-language-select{min-width:220px;max-width:100%;padding:11px 38px 11px 13px;border:1px solid rgba(52,72,59,.25);border-radius:0;background:#f5f2ec;color:#34483b;font:12px 'DM Sans',Arial,sans-serif}",
    "#pt-language-select:focus-visible{outline:2px solid #b9a486;outline-offset:3px}",
    ".pt-translation-note,.pt-language-status{max-width:300px;margin:0;color:#77766d;font-size:10px;line-height:1.6}",
    ".pt-language-status[data-error=true]{color:#9b4b3e}",
    "@media(max-width:650px){.pt-global-footer{flex-direction:column;gap:25px}#pt-language-select{width:min(100%,320px)}}"
  ].join("");
  document.head.appendChild(styles);
  footer.appendChild(extra);

  const select = extra.querySelector("#pt-language-select");
  const status = extra.querySelector(".pt-language-status");
  let originalTextNodes = [];
  let originalAttributes = [];
  let originalTitle = document.title;
  let originalDescription = document.querySelector('meta[name="description"]')?.content || "";

  function captureOriginalContent() {
    if (originalTextNodes.length) return;
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        const parent = node.parentElement;
        if (!parent || parent.closest("script,style,noscript,svg,select,option,textarea,input,[data-no-translate]")) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    let node;
    while ((node = walker.nextNode())) originalTextNodes.push({ node, value: node.nodeValue });

    ["alt", "title", "aria-label", "placeholder"].forEach((attribute) => {
      document.querySelectorAll("body *").forEach((element) => {
        if (element.closest("[data-no-translate]")) return;
        if (element.hasAttribute(attribute) && element.getAttribute(attribute).trim()) {
          originalAttributes.push({ element, attribute, value: element.getAttribute(attribute) });
        }
      });
    });
    originalTitle = document.title;
    originalDescription = document.querySelector('meta[name="description"]')?.content || "";
  }

  async function translateBatch(values, target) {
    const response = await fetch("/api/translate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ q: values, target })
    });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(payload.error || "Translation service is unavailable.");
    return payload.translations || [];
  }

  async function translatePage(target) {
    captureOriginalContent();
    document.documentElement.lang = target;
    if (target === "en") {
      originalTextNodes.forEach(({ node, value }) => { node.nodeValue = value; });
      originalAttributes.forEach(({ element, attribute, value }) => element.setAttribute(attribute, value));
      document.title = originalTitle;
      const meta = document.querySelector('meta[name="description"]');
      if (meta) meta.content = originalDescription;
      status.textContent = "English selected.";
      return;
    }

    const jobs = originalTextNodes.map((item) => ({ kind: "text", ...item }))
      .concat(originalAttributes.map((item) => ({ kind: "attribute", ...item })))
      .concat([{ kind: "title", value: originalTitle }]);
    if (originalDescription) jobs.push({ kind: "description", value: originalDescription });

    for (let offset = 0; offset < jobs.length; offset += 45) {
      const batch = jobs.slice(offset, offset + 45);
      const translated = await translateBatch(batch.map((job) => job.value), target);
      batch.forEach((job, index) => {
        const rawValue = translated[index];
        if (typeof rawValue !== "string") return;
        const decoder = document.createElement("textarea");
        decoder.innerHTML = rawValue;
        const value = decoder.value;
        if (job.kind === "text") job.node.nodeValue = value;
        else if (job.kind === "attribute") job.element.setAttribute(job.attribute, value);
        else if (job.kind === "title") document.title = value;
        else if (job.kind === "description") {
          const meta = document.querySelector('meta[name="description"]');
          if (meta) meta.content = value;
        }
      });
      status.textContent = "Translating page… " + Math.min(offset + batch.length, jobs.length) + " of " + jobs.length;
    }
    status.textContent = "Page translated. Machine translation may contain errors.";
  }

  async function loadLanguages() {
    try {
      const response = await fetch("/api/languages");
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(payload.error || "Could not load languages.");
      const languages = (payload.languages || []).filter((item) => item.code && item.name);
      languages.sort((a, b) => a.name.localeCompare(b.name));
      const english = languages.find((item) => item.code === "en");
      const ordered = english ? [english, ...languages.filter((item) => item.code !== "en")] : languages;
      select.replaceChildren();
      ordered.forEach((language) => {
        const option = document.createElement("option");
        option.value = language.code;
        option.textContent = language.name;
        select.appendChild(option);
      });
      status.textContent = languages.length + " languages available.";
      const saved = localStorage.getItem(languageStoreKey) || "en";
      if ([...select.options].some((option) => option.value === saved)) {
        select.value = saved;
        if (saved !== "en") await translatePage(saved);
      }
    } catch (error) {
      status.dataset.error = "true";
      status.textContent = error.message.includes("not configured")
        ? "Language translation is not configured yet."
        : "Language list unavailable. Please try again later.";
    }
  }

  select.addEventListener("change", async () => {
    const target = select.value || "en";
    select.disabled = true;
    status.dataset.error = "false";
    status.textContent = target === "en" ? "Switching to English…" : "Translating this page…";
    try {
      localStorage.setItem(languageStoreKey, target);
      await translatePage(target);
    } catch (error) {
      status.dataset.error = "true";
      status.textContent = error.message || "Translation failed. Please try again.";
    } finally {
      select.disabled = false;
    }
  });
  loadLanguages();
})();