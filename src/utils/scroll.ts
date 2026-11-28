export function preloadLazySections() {
  if (typeof window === 'undefined') return;
  const loaders = [
    () => import('../components/ProjectsSection'),
    () => import('../components/ShowcaseBanner'),
    () => import('../components/Services'),
    () => import('../components/ProjectEstimator'),
    () => import('../components/LaunchBanner'),
    () => import('../components/FaqSection'),
    () => import('../components/Footer'),
  ];
  loaders.forEach((load) => {
    void load();
  });
}

function getHeaderHeight(): number {
  const header = document.querySelector('header');
  return header ? header.getBoundingClientRect().height : 68;
}

function computeTargetScrollY(section: HTMLElement): number {
  const titleEl = section.querySelector<HTMLElement>('[data-section-title]') || section;
  const headerHeight = getHeaderHeight();
  const rect = titleEl.getBoundingClientRect();
  const absoluteTop = rect.top + window.scrollY;
  // Position the section title cleanly below the fixed navbar with balanced breathing room
  const topOffset = headerHeight + 24;
  return Math.max(0, Math.round(absoluteTop - topOffset));
}

export function scrollToSection(sectionId: string) {
  const id = sectionId.replace(/^#/, '');

  if (id === 'inicio') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  // Trigger preload so any lazy-loaded intermediate sections settle immediately
  preloadLazySections();

  const performScroll = () => {
    const section = document.getElementById(id);
    if (!section) return false;

    const targetY = computeTargetScrollY(section);
    window.scrollTo({ top: targetY, behavior: 'smooth' });
    return Boolean(section.querySelector('[data-section-title]'));
  };

  const hasMountedRealSection = performScroll();

  // If intermediate lazy chunks are still hydrating and shift layout, re-align cleanly once settled
  if (!hasMountedRealSection) {
    let attempts = 0;
    const checkAndAlign = () => {
      attempts += 1;
      const ready = performScroll();
      if (!ready && attempts < 25) {
        window.setTimeout(checkAndAlign, 60);
      }
    };
    window.setTimeout(checkAndAlign, 80);
  } else {
    // Re-check once after 320ms in case an intermediate lazy section expanded above
    window.setTimeout(() => {
      const section = document.getElementById(id);
      if (!section) return;
      const correctedY = computeTargetScrollY(section);
      if (Math.abs(window.scrollY - correctedY) > 40) {
        window.scrollTo({ top: correctedY, behavior: 'smooth' });
      }
    }, 320);
  }
}
