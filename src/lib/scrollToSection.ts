const PENDING_SCROLL_KEY = "cd_scroll_target";

export function scrollToSectionId(id: string) {
  const el = document.getElementById(id);
  if (!el) return false;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
  return true;
}

export function queueCrossPageScroll(id: string) {
  try {
    sessionStorage.setItem(PENDING_SCROLL_KEY, id);
  } catch {
    // ignore storage errors
  }
}

export function consumeCrossPageScroll() {
  try {
    const id = sessionStorage.getItem(PENDING_SCROLL_KEY);
    if (!id) return null;
    sessionStorage.removeItem(PENDING_SCROLL_KEY);
    return id;
  } catch {
    return null;
  }
}
