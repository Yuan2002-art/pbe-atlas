"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { WORDMARK } from "@/company/public-copy";

/* ===========================================================================
   The TLR header.

   Four top-level destinations, because the consultancy is now the site's
   primary identity and the research is one of its two instruments:

     Company          who TLR is
     Research Atlas   the evidence — map, register, brands, events, research
     Decision Tool    the method — guided consultation, framework, demo
     Strategy & Design  worked client projects, from question to space

   THE NAMES ARE THE PUBLIC ONES, AND THE ROUTES DID NOT MOVE.

   "Decision Studio" became "Decision Tool" and "Scenarios" became
   "Strategy & Design" because a visitor should know what a destination is
   for before clicking it. `/studio` and `/scenarios` are unchanged, so
   every existing link still works, and the Studio keeps its product name
   inside the menu. See `company/terms.ts`.

   THE MAP IS NO LONGER THE FRONT DOOR. It was `/` for the whole life of the
   Atlas and is now one entry inside Research Atlas, at `/atlas`. Legacy
   filtered links such as `/?brand=arcteryx` still work: `/` forwards any
   request carrying map filters, with the query intact. See `src/app/page.tsx`.

   Clicking a group's own label still navigates, so the menu is never
   something you must open to get anywhere.

   COMPANY IS A GROUP TOO, since December 2026: the practice page at `/` and
   `/company/about`, which is About TLR — the founder, the Capstone advisors
   and the closing statement. It is a group rather than a second top-level
   item because About belongs under Company and because the group component
   is already keyboard-reachable; see the toggle button below.

   `/about` is NOT that page. It is the Atlas method page and stays where it
   is, inside Research Atlas, with every link to it unchanged.
   =========================================================================== */

interface NavLink {
  href: string;
  label: string;
  note?: string;
}

interface NavGroup {
  href: string;
  label: string;
  /** Routes that should light this group up, beyond its own href. */
  owns: string[];
  links?: NavLink[];
}

const NAV: NavGroup[] = [
  {
    href: "/",
    label: "Company",
    owns: ["/company"],
    links: [
      { href: "/", label: "The practice", note: "What TLR is and how it works" },
      {
        href: "/company/about",
        label: "About TLR",
        note: "The founder, the advisors, the closing",
      },
    ],
  },
  {
    href: "/atlas",
    label: "Research Atlas",
    owns: ["/atlas", "/cases", "/brands", "/events", "/research", "/about"],
    links: [
      { href: "/atlas", label: "Map Explorer", note: "Every case, on one map" },
      { href: "/cases", label: "Case register", note: "The researched record" },
      { href: "/brands", label: "Brands" },
      { href: "/events", label: "Events" },
      { href: "/research", label: "Research layer", note: "Evidence and readings" },
      { href: "/about", label: "Method" },
    ],
  },
  {
    href: "/studio",
    label: "Decision Tool",
    owns: ["/studio", "/strategy"],
    links: [
      {
        href: "/studio",
        label: "Start a consultation",
        note: "The Studio — guided, question by question",
      },
      { href: "/strategy/demonstration", label: "Worked demonstration" },
      { href: "/strategy", label: "The framework" },
      { href: "/strategy/archetypes", label: "System tests" },
    ],
  },
  {
    href: "/scenarios",
    label: "Strategy & Design",
    owns: ["/scenarios"],
    links: [
      { href: "/scenarios", label: "All projects", note: "Three ways a commission is framed" },
      { href: "/scenarios/model-01", label: "Nike × Formula 1", note: "One partnership, five perspectives" },
      { href: "/scenarios/model-02", label: "Chamonix 2027", note: "One event, three brands" },
      { href: "/scenarios/model-03", label: "Arc'teryx", note: "One client, three opportunities" },
      { href: "/scenarios/methods", label: "Experience Translation", note: "Five design methods" },
    ],
  },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  /* `/` is the company page and must match exactly, or every route in the
     site would light it up. */
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  const groupActive = (group: NavGroup) =>
    isActive(group.href) || group.owns.some((href) => isActive(href));

  /* Escape closes the open menu; so does a click outside the nav. Both are
     what a reader expects, and neither is worth a library. */
  useEffect(() => {
    if (!openGroup) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenGroup(null);
    };
    const onDown = (e: MouseEvent) => {
      if (!navRef.current?.contains(e.target as Node)) setOpenGroup(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
    };
  }, [openGroup]);

  /* Route change closes both menus. */
  useEffect(() => {
    setOpenGroup(null);
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header className="tlr-header">
      <div className="tlr-header__bar">
        {/* The wordmark is typographic and temporary — the final logo is
            supplied separately, and nothing here waits for it. A plain
            anchor rather than a Link: map filter state is read from the
            address bar on mount, so a client-side navigation away from a
            filtered map would leave the filters in place. */}
        <a href="/" className="tlr-wordmark" aria-label={WORDMARK.expansion}>
          {WORDMARK.logo ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              className="tlr-wordmark__logo"
              src={WORDMARK.logo.src}
              alt={WORDMARK.logo.alt}
            />
          ) : (
            <span className="tlr-wordmark__letters">{WORDMARK.letters}</span>
          )}
          <span className="tlr-wordmark__expansion">{WORDMARK.expansion}</span>
        </a>

        <nav ref={navRef} className="tlr-nav" aria-label="Main">
          {NAV.map((group) => {
            const active = groupActive(group);
            const open = openGroup === group.label;

            if (!group.links) {
              return (
                <Link
                  key={group.href}
                  href={group.href}
                  aria-current={active ? "page" : undefined}
                  className={`tlr-nav__item${active ? " tlr-nav__item--on" : ""}`}
                >
                  {group.label}
                </Link>
              );
            }

            return (
              <div key={group.href} className="tlr-nav__group">
                <Link
                  href={group.href}
                  aria-current={active ? "page" : undefined}
                  className={`tlr-nav__item${active ? " tlr-nav__item--on" : ""}`}
                  onMouseEnter={() => setOpenGroup(group.label)}
                  onFocus={() => setOpenGroup(group.label)}
                >
                  {group.label}
                </Link>
                <button
                  type="button"
                  className="tlr-nav__toggle"
                  aria-expanded={open}
                  aria-haspopup="menu"
                  aria-controls={`menu-${group.label.replace(/\s+/g, "-")}`}
                  aria-label={`${group.label} menu`}
                  onClick={() => setOpenGroup(open ? null : group.label)}
                >
                  <span aria-hidden>{open ? "–" : "+"}</span>
                </button>

                {open && (
                  <div
                    id={`menu-${group.label.replace(/\s+/g, "-")}`}
                    role="menu"
                    className="tlr-menu"
                    onMouseLeave={() => setOpenGroup(null)}
                  >
                    {group.links.map((link) => {
                      const on = isActive(link.href);
                      return (
                        <Link
                          key={link.href}
                          href={link.href}
                          role="menuitem"
                          aria-current={on ? "page" : undefined}
                          className={`tlr-menu__item${on ? " tlr-menu__item--on" : ""}`}
                        >
                          <span className="tlr-menu__label">{link.label}</span>
                          {link.note && <span className="tlr-menu__note">{link.note}</span>}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Mobile toggle. The hiding lives on the wrapper, not the button:
            a display rule on the control itself outranks a responsive
            utility on the same element, which once left this button sitting
            on the desktop bar beside the nav it duplicates. */}
        <div className="tlr-header__menu-btn">
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            className="tlr-btn tlr-btn--quiet"
          >
            {mobileOpen ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav id="mobile-nav" aria-label="Main" className="tlr-mobile">
          {NAV.map((group) => (
            <div key={group.href} className="tlr-mobile__group">
              <Link
                href={group.href}
                onClick={() => setMobileOpen(false)}
                aria-current={groupActive(group) ? "page" : undefined}
                className={`tlr-mobile__head${groupActive(group) ? " tlr-mobile__head--on" : ""}`}
              >
                {group.label}
              </Link>
              {group.links && (
                <div className="tlr-mobile__links">
                  {group.links.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      aria-current={isActive(link.href) ? "page" : undefined}
                      className={`tlr-mobile__link${
                        isActive(link.href) ? " tlr-mobile__link--on" : ""
                      }`}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
      )}
    </header>
  );
}
