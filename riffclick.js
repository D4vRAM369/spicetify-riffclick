/* RiffClick – Open the selected Spotify track in Spotriff. */
(() => {
  "use strict";

  function trackId(uris) {
    if (!Array.isArray(uris) || uris.length !== 1 || typeof uris[0] !== "string") {
      return null;
    }
    return /^spotify:track:([A-Za-z0-9]{22})$/.exec(uris[0])?.[1] ?? null;
  }

  function register() {
    const MenuItem = globalThis.Spicetify?.ContextMenu?.Item;
    if (!MenuItem) return false;

    const locale = globalThis.navigator?.language || Intl.DateTimeFormat().resolvedOptions().locale;
    const label = /^es(?:[-_]|$)/i.test(locale) ? "Abrir en Spotriff" : "Open in Spotriff";

    new MenuItem(label, uris => {
      const id = trackId(uris);
      if (!id) return;

      const url = new URL("https://www.spotriff.com/en");
      url.searchParams.set("no", "100");
      url.searchParams.set("url", "https://open.spotify.com/track/" + id);

      const anchor = document.createElement("a");
      anchor.href = url.href;
      anchor.target = "_blank";
      anchor.rel = "noopener noreferrer";
      document.body.append(anchor);
      try {
        anchor.click();
      } finally {
        anchor.remove();
      }
    }, uris => trackId(uris) !== null).register();

    return true;
  }

  if (!register()) {
    let attempts = 0;
    const timer = setInterval(() => {
      if (register() || ++attempts >= 150) clearInterval(timer);
    }, 200);
  }
})();
