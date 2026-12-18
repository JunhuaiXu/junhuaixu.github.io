(() => {
  const site = "https://junhuaixu.github.io";
  const endpoint = document.currentScript.dataset.origin;
  if (location.origin !== site || !endpoint || navigator.doNotTrack === "1" ||
      navigator.globalPrivacyControl || navigator.webdriver || location.pathname === "/terms/") return;

  // Do not send the URL, query, fragment, link text, user input or referrer.
  const page = location.pathname;
  const documents = {
    "/assets/files/Junhuai_Xu_CV.pdf": "cv",
    "/assets/files/Junhuai_Xu_Publication_List.pdf": "publications",
    "/assets/files/Junhuai_Xu_Research_Statement.pdf": "statement"
  };

  function send(action) {
    fetch(endpoint + "/collect", {
      method: "POST", mode: "cors", credentials: "omit", redirect: "error",
      referrerPolicy: "no-referrer", keepalive: true,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ page, action })
    }).catch(() => {}); // Analytics must never interrupt navigation.
  }

  function view() {
    if (document.visibilityState !== "visible") return;
    document.removeEventListener("visibilitychange", view);
    send("view");
  }
  document.addEventListener("visibilitychange", view);
  view();
  window.addEventListener("pageshow", e => { if (e.persisted) send("view"); });

  function click(e) {
    if (!e.isTrusted || (e.type === "auxclick" && e.button !== 1)) return;
    const link = e.target.closest?.("a[href]");
    if (!link) return;
    const url = new URL(link.href, location.href);
    if (url.origin === site && documents[url.pathname]) send(documents[url.pathname]);
    else if (url.origin === "https://doi.org") send("paper");
    else if (url.origin === "https://scholar.google.com") send("scholar");
    else if (url.protocol === "mailto:") send("email");
  }
  document.addEventListener("click", click, true);
  document.addEventListener("auxclick", click, true);
})();
