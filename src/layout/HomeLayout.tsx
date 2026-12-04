"use client";

import { AppTransition } from "@/components/transition/AppTransition";
import { ROUTES, TABS, THEMES, ThemeMode } from "@/constants";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ReactNode,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import "./styles.css";

interface NavItem {
  label: string;
  href: string;
  accent: string;
  icon: ReactNode;
}

const NAV_ITEMS: NavItem[] = [
  {
    label: TABS.HOME,
    href: ROUTES.HOME,
    accent: "#38bdf8",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 10.5 12 3l9 7.5" />
        <path d="M5.5 9.5V20h13V9.5" />
      </svg>
    ),
  },
  {
    label: TABS.ABOUT,
    href: ROUTES.ABOUT,
    accent: "#38bdf8",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="8" r="4" />
        <path d="M5 20a7 7 0 0 1 14 0" />
      </svg>
    ),
  },
  {
    label: TABS.PROJECT,
    href: ROUTES.PROJECT,
    accent: "#34d399",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="7" width="18" height="13" rx="2" />
        <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      </svg>
    ),
  },
  {
    label: TABS.ACHIEVEMENT,
    href: ROUTES.ACHIEVEMENT,
    accent: "#fbbf24",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="9" r="5" />
        <path d="M8.5 13.5 7 21l5-2.5L17 21l-1.5-7.5" />
      </svg>
    ),
  },
  {
    label: TABS.CONTACT,
    href: ROUTES.CONTACT,
    accent: "#60a5fa",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m4 7 8 6 8-6" />
      </svg>
    ),
  },
  {
    label: TABS.BUY_ME_COFFEE,
    href: ROUTES.DONATE,
    accent: "#f59e0b",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M17 8h1.5a3 3 0 0 1 0 6H17" />
        <path d="M4 8h13v7a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V8Z" />
        <path d="M7 3v2M11 3v2M15 3v2" />
      </svg>
    ),
  },
];

export const isBrowser = (): boolean => typeof window !== "undefined";

export const HomeLayout = ({ children }: { children: ReactNode }) => {
  const pathname = usePathname();
  const [theme, setTheme] = useState<ThemeMode>(THEMES.DARK);

  // Sliding active & hover pill measurements for desktop nav
  const navRef = useRef<HTMLElement>(null);
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const [activePill, setActivePill] = useState<{
    left: number;
    width: number;
    ready: boolean;
    animate: boolean;
  }>({ left: 0, width: 0, ready: false, animate: false });
  const [hoverPill, setHoverPill] = useState<{
    left: number;
    width: number;
    visible: boolean;
  }>({ left: 0, width: 0, visible: false });

  const activeIndex = Math.max(
    0,
    NAV_ITEMS.findIndex((item) => item.href === pathname),
  );
  const activeAccent = NAV_ITEMS[activeIndex]?.accent || "#38bdf8";

  const measureActive = useCallback(
    (animate: boolean) => {
      const el = itemRefs.current[activeIndex];
      if (!el) return;
      setActivePill({
        left: el.offsetLeft,
        width: el.offsetWidth,
        ready: true,
        animate,
      });
    },
    [activeIndex],
  );

  useLayoutEffect(() => {
    measureActive(activePill.ready);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIndex, measureActive]);

  useEffect(() => {
    const onResize = () => measureActive(false);
    window.addEventListener("resize", onResize, { passive: true });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => measureActive(false));
    }
    return () => window.removeEventListener("resize", onResize);
  }, [measureActive]);

  useEffect(() => {
    const attr = document.documentElement.getAttribute("data-theme");
    if (attr === THEMES.LIGHT || attr === THEMES.DARK) {
      setTheme(attr);
    }
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);

  const handleItemEnter = (index: number) => {
    const el = itemRefs.current[index];
    if (!el) return;
    setHoverPill({
      left: el.offsetLeft,
      width: el.offsetWidth,
      visible: true,
    });
  };

  const handleNavLeave = () => {
    setHoverPill((prev) => ({ ...prev, visible: false }));
  };

  const toggleTheme = () => {
    const nextTheme: ThemeMode =
      theme === THEMES.DARK ? THEMES.LIGHT : THEMES.DARK;
    setTheme(nextTheme);
    document.documentElement.style.removeProperty("--sc-canvas");
    document.documentElement.setAttribute("data-theme", nextTheme);
    try {
      localStorage.setItem("THEME", nextTheme);
    } catch {
      // ignore storage errors
    }
  };

  return (
    <div className="app-shell">
      {/* Subtle static film grain for dark surface depth */}
      <div className="sc-grain" aria-hidden="true" />

      {/* Top Navigation Chrome */}
      <header className="site-nav" role="banner">
        <div className="site-nav__inner">
          <Link href={ROUTES.HOME} className="site-nav__brand">
            <span
              className="site-nav__dot"
              style={{ backgroundColor: activeAccent }}
              aria-hidden="true"
            />
            <span>LEVI</span>
            <span className="site-nav__year">.26</span>
          </Link>

          {/* Sculpted Glass Dock with Liquid Sliding Active + Hover Pills */}
          <nav
            ref={navRef}
            className="site-nav__links"
            aria-label="Primary navigation"
            onMouseLeave={handleNavLeave}
            style={
              { ["--nav-accent" as string]: activeAccent } as React.CSSProperties
            }
          >
            {/* Soft sliding hover highlight */}
            <span
              className={`site-nav__hover-pill ${hoverPill.visible ? "is-visible" : ""}`}
              style={{
                transform: `translate3d(${hoverPill.left}px, 0, 0)`,
                width: `${hoverPill.width}px`,
              }}
              aria-hidden="true"
            />

            {/* Liquid sliding active pill with color-morphing top/bottom sheen */}
            <span
              className={`site-nav__active-pill ${activePill.ready ? "is-ready" : ""} ${activePill.animate ? "is-animated" : ""}`}
              style={{
                transform: `translate3d(${activePill.left}px, 0, 0)`,
                width: `${activePill.width}px`,
              }}
              aria-hidden="true"
            />

            {NAV_ITEMS.map((item, idx) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  ref={(node) => {
                    itemRefs.current[idx] = node;
                  }}
                  onMouseEnter={() => handleItemEnter(idx)}
                  onFocus={() => handleItemEnter(idx)}
                  className={`site-nav__link ${active ? "is-active" : ""}`}
                  aria-current={active ? "page" : undefined}
                >
                  <span className="site-nav__link-label">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="site-nav__actions">
            <a
              href="/pdf/Nguyen-Van-Luan-2026.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="site-nav__cv"
            >
              <span>CV 2026</span>
              <svg
                className="w-3.5 h-3.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M7 17 17 7M7 7h10v10" />
              </svg>
            </a>

            <button
              type="button"
              onClick={toggleTheme}
              className="site-nav__theme"
              aria-label={`Switch to ${theme === THEMES.DARK ? "light" : "dark"} mode`}
              title={`Switch to ${theme === THEMES.DARK ? "light" : "dark"} mode`}
            >
              {theme === THEMES.DARK ? (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content with Editorial Shutter & Route Choreography */}
      <main className="app-main">
        <AppTransition>{children}</AppTransition>
      </main>

      {/* Mobile Bottom Dock with Sliding Indicator */}
      <nav
        className="mobile-dock"
        aria-label="Mobile navigation"
        style={{ ["--nav-accent" as string]: activeAccent } as React.CSSProperties}
      >
        <div className="mobile-dock__track" aria-hidden="true">
          <span
            className="mobile-dock__slider"
            style={{
              transform: `translate3d(${activeIndex * 100}%, 0, 0)`,
            }}
          />
        </div>

        {NAV_ITEMS.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`mobile-dock__item ${active ? "is-active" : ""}`}
              aria-current={active ? "page" : undefined}
              aria-label={item.label}
            >
              <span className="mobile-dock__icon">{item.icon}</span>
              <span className="mobile-dock__label">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
};
