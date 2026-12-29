import { useEffect } from "react";
import { trackContactClick, trackCtaClick, trackSectionView } from "@/lib/analytics";

function sectionIsHalfVisible(entry: IntersectionObserverEntry): boolean {
  const visible = entry.intersectionRect.height;
  const target = entry.boundingClientRect.height;
  const viewport = entry.rootBounds?.height ?? window.innerHeight;
  if (target <= 0 || viewport <= 0) return false;
  return visible / target >= 0.5 || visible / viewport >= 0.5;
}

export function SiteAnalytics() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const clickable = target.closest("a,button");
      if (!clickable) return;

      const href = clickable.getAttribute("href") ?? "";
      if (href.startsWith("mailto:")) {
        trackContactClick("email");
      } else if (href.startsWith("tel:")) {
        trackContactClick("phone");
      }

      const ctaText = clickable.getAttribute("data-cta");
      const ctaLocation = clickable.getAttribute("data-cta-location");
      if (ctaText && ctaLocation) {
        trackCtaClick(ctaText, ctaLocation);
      }
    };

    document.addEventListener("click", onClick);

    const sections = Array.from(document.querySelectorAll<HTMLElement>("main section[id]"));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting || !sectionIsHalfVisible(entry)) continue;
          const id = entry.target.id;
          if (id) trackSectionView(id);
        }
      },
      { threshold: [0, 0.25, 0.5, 0.75, 1] },
    );
    for (const section of sections) observer.observe(section);

    return () => {
      document.removeEventListener("click", onClick);
      observer.disconnect();
    };
  }, []);

  return null;
}
