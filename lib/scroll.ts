// Shared scroll progress (0..1) so the fixed 3D canvas can fly the camera in
// sync with native page scroll — real DOM scroll keeps content accessible.

export const scrollState = { progress: 0, velocity: 0 };

export function initScrollTracking(): () => void {
  let last = 0;
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const p = max > 0 ? window.scrollY / max : 0;
    scrollState.velocity = p - last;
    scrollState.progress = p;
    last = p;
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  return () => {
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", onScroll);
  };
}
