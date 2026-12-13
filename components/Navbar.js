"use client";

import { useEffect, useState } from "react";
import NavLink from "@/components/NavLink";
import ThemeToggle from "@/components/ThemeToggle";

export default function Navbar({ links }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // While the mobile menu is open, let the Escape key close it.
  useEffect(() => {
    if (!isMenuOpen) return;

    function handleKeyDown(event) {
      if (event.key === "Escape") setIsMenuOpen(false);
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 bg-white/90 shadow-md shadow-black/5 backdrop-blur dark:bg-[#2a2a2c]/95 dark:shadow-black/30">
      <nav className="mx-auto flex max-w-6xl items-center justify-end gap-8 px-6 py-4">
        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <NavLink key={link.href} href={link.href} label={link.label} />
          ))}
        </div>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
            className="flex h-9 w-9 items-center justify-center rounded-md text-zinc-700 md:hidden dark:text-zinc-200"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-6 w-6" aria-hidden="true">
              {isMenuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </nav>

      {isMenuOpen && (
        <div className="flex flex-col items-end gap-3 px-6 pb-5 md:hidden">
          {links.map((link) => (
            <NavLink key={link.href} href={link.href} label={link.label} onClick={closeMenu} />
          ))}
        </div>
      )}
    </header>
  );
}
