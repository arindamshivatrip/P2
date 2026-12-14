"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { ChatLauncher } from "@/components/arillm/chat-launcher";
import { useArillm } from "@/components/arillm/chat-provider";
import { Container } from "@/components/layout/container";
import { homeHeader } from "@/data/home";
import { navItems } from "@/data/site";
import { MOBILE_NAVIGATION_ID, mobileMenuDisclosureProps } from "@/components/layout/mobile-menu-accessibility";
import { lockBodyScroll } from "@/lib/scroll-lock";
import { cn } from "@/lib/utils";

type HeaderNavLinkProps = {
  href: string;
  label: string;
  isActive: boolean;
  className?: string;
};

function HeaderNavLink({ href, label, isActive, className }: HeaderNavLinkProps) {
  return (
    <Link
      href={href}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "relative whitespace-nowrap pb-1 font-body text-[0.9375rem] text-foreground/80 lg:text-base hover:text-foreground",
        isActive && "text-foreground",
        className
      )}
    >
      <span>{label}</span>
      {isActive ? (
        <span
          aria-hidden="true"
          className="absolute -bottom-[2px] left-0 h-px w-full bg-accent"
        />
      ) : null}
    </Link>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const { open: chatOpen } = useArillm();
  const menuDuration = prefersReducedMotion ? 0.01 : 0.3;

  const dismissMenu = useCallback(() => {
    setMenuOpen(false);
    menuToggleRef.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen || chatOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || event.defaultPrevented) return;
      event.preventDefault();
      dismissMenu();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [chatOpen, dismissMenu, menuOpen]);

  // The menu stays mounted briefly during its exit animation.
  useLayoutEffect(() => {
    if (mobileMenuRef.current) mobileMenuRef.current.inert = !menuOpen;
  }, [menuOpen]);

  // The open menu sits over the page, so stop the page behind it scrolling.
  // Widening past md hides the menu, so close it then too or the lock sticks.
  useEffect(() => {
    if (!menuOpen) return;
    const unlock = lockBodyScroll();
    const desktop = window.matchMedia("(min-width: 768px)");
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setMenuOpen(false);
    };
    desktop.addEventListener("change", onChange);
    return () => {
      unlock();
      desktop.removeEventListener("change", onChange);
    };
  }, [menuOpen]);

  return (
    <>
      {/* A sibling stays viewport-fixed outside the blurred header. */}
      {menuOpen ? (
        <button
          type="button"
          tabIndex={-1}
          aria-hidden="true"
          aria-label="Close mobile menu"
          className="fixed inset-0 top-[4.4rem] z-20 bg-transparent md:hidden"
          onPointerDown={(event) => event.preventDefault()}
          onClick={dismissMenu}
        />
      ) : null}
      <header
        className="sticky top-0 z-30 border-b border-border/70 bg-background/80 backdrop-blur"
        onBlur={(event) => {
          if (menuOpen && !chatOpen && !event.currentTarget.contains(event.relatedTarget)) {
            setMenuOpen(false);
          }
        }}
      >
        {/* The open chat drawer takes 380px from the page column on desktop, so on narrower displays
            the header tightens: smaller wordmark, closer nav, and no Home (the wordmark links there). */}
        <Container className="flex h-[4.4rem] items-center justify-between gap-4 sm:max-md:gap-6 md:h-[4.8rem] md:max-[850px]:px-4">
          <Link
            href="/"
            className={cn(
              "min-w-0 max-w-[60%] truncate font-display text-sm tracking-tight sm:text-base md:max-w-none lg:text-lg",
              chatOpen && "lg:text-base min-[1440px]:text-lg"
            )}
          >
            {homeHeader.wordmark}
          </Link>
          <nav
            aria-label="Primary"
            className={cn("hidden shrink-0 gap-2.5 md:flex min-[850px]:gap-3.5 lg:gap-8", chatOpen && "lg:gap-3.5 min-[1440px]:gap-8")}
          >
            {navItems.map((item) => {
              const isHome = item.href === "/";
              const isActive = isHome ? pathname === "/" : pathname.startsWith(item.href);

              return (
                <HeaderNavLink
                  key={item.href}
                  href={item.href}
                  label={item.label}
                  isActive={isActive}
                  className={isHome && chatOpen ? "lg:hidden min-[1440px]:block" : undefined}
                />
              );
            })}
            <ChatLauncher variant="desktop" />
          </nav>
          <div className="flex shrink-0 items-center gap-2 md:hidden">
              <ChatLauncher variant="mobile" />
              <button
                ref={menuToggleRef}
                type="button"
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                {...mobileMenuDisclosureProps(menuOpen)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border/65 text-foreground/90 transition-colors hover:bg-surface md:hidden"
                onClick={(event) => {
                  event.currentTarget.focus({ preventScroll: true });
                  setMenuOpen((previous) => !previous);
                }}
              >
                <span className="sr-only">{menuOpen ? "Close menu" : "Open menu"}</span>
                <span className="relative block h-4 w-4">
                  <span
                    className={cn(
                      "absolute left-0 top-[3px] h-px w-4 bg-current transition-transform duration-200",
                      menuOpen && "translate-y-[4px] rotate-45"
                    )}
                  />
                  <span
                    className={cn(
                      "absolute left-0 top-[7px] h-px w-4 bg-current transition-opacity duration-200",
                      menuOpen && "opacity-0"
                    )}
                  />
                  <span
                    className={cn(
                      "absolute left-0 top-[11px] h-px w-4 bg-current transition-transform duration-200",
                      menuOpen && "-translate-y-[4px] -rotate-45"
                    )}
                  />
                </span>
              </button>
          </div>
        </Container>
        <div id={MOBILE_NAVIGATION_ID} className="contents">
          <AnimatePresence initial={false}>
            {menuOpen ? (
              <motion.div
                key="mobile-menu"
                ref={mobileMenuRef}
                className="relative z-30 overflow-hidden border-t border-border/60 bg-background md:hidden"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: menuDuration, ease: [0.22, 0.61, 0.36, 1] }}
              >
                <Container>
                  <motion.nav
                    aria-label="Mobile primary"
                    className="flex flex-col py-3"
                    initial={{ y: prefersReducedMotion ? 0 : -6, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: menuDuration, ease: [0.22, 0.61, 0.36, 1] }}
                  >
                    {navItems.map((item) => {
                      const isHome = item.href === "/";
                      const isActive = isHome ? pathname === "/" : pathname.startsWith(item.href);

                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          aria-current={isActive ? "page" : undefined}
                          onClick={() => setMenuOpen(false)}
                          className={cn(
                            "block py-2.5 font-body text-base text-foreground/85 transition-colors hover:text-foreground",
                            isActive && "text-foreground"
                          )}
                        >
                          {item.label}
                        </Link>
                      );
                    })}
                  </motion.nav>
                </Container>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </header>
    </>
  );
}
