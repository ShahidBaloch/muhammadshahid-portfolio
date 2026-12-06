// Monetag In-Page Push (zone 12433505). Loaded after first scroll/tap/key or
// an 8s fallback so it never blocks LCP; skipped for bots and noindex pages.
const ZONE = "12433505";
const SRC = "https://nap5k.com/tag.min.js";

function shouldSkip(): boolean {
  if (navigator.webdriver) return true;
  const robots = document.querySelector('meta[name="robots"]')?.getAttribute("content") ?? "";
  return /noindex/i.test(robots);
}

if (!shouldSkip()) {
  let loaded = false;
  const load = () => {
    if (loaded) return;
    loaded = true;
    const s = document.createElement("script");
    s.async = true;
    s.dataset.zone = ZONE;
    s.src = SRC;
    document.body.appendChild(s);
  };
  window.addEventListener("scroll", load, { once: true, passive: true });
  window.addEventListener("pointerdown", load, { once: true, passive: true });
  window.addEventListener("keydown", load, { once: true });
  window.setTimeout(load, 8000);
}
