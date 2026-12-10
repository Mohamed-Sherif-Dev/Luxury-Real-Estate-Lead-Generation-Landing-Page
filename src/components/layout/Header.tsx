"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { PROJECT_CONFIG } from "@/data/project";
import { cn, scrollToSection } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

interface HeaderProps {
  onBookClick: () => void;
}

export function Header({ onBookClick }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    scrollToSection(href);
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-forest-950/95 backdrop-blur-md border-b border-ivory-200/10 py-3.5 shadow-lg shadow-forest-950/15"
          : "bg-gradient-to-b from-forest-950/75 via-forest-950/35 to-transparent py-5"
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("#hero");
          }}
          className="group flex flex-col focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bronze-400"
        >
          <span
            style={{ fontFamily: "var(--font-display)" }}
            className="text-lg sm:text-xl font-semibold tracking-[0.18em] text-ivory-50 transition-colors group-hover:text-bronze-400"
          >
            {PROJECT_CONFIG.brandNameEn}
          </span>
          <span className="text-[11px] text-bronze-400/90">
            {PROJECT_CONFIG.brandNameAr} • {PROJECT_CONFIG.locationLabel}
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav
          aria-label="التنقل الرئيسي"
          className="hidden lg:flex items-center gap-8"
        >
          {PROJECT_CONFIG.navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.href);
              }}
              className="relative text-sm font-medium text-ivory-100/90 transition-colors duration-200 hover:text-bronze-400 py-1 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-center after:scale-x-0 after:bg-bronze-400 after:transition-transform after:duration-300 hover:after:scale-x-100"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:block">
          <Button variant="primary" size="sm" onClick={onBookClick}>
            {PROJECT_CONFIG.headerCta}
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? "إغلاق القائمة" : "فتح القائمة"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ivory-200/25 bg-forest-900/60 text-ivory-50 backdrop-blur-sm transition-colors hover:border-bronze-400 hover:text-bronze-400 lg:hidden cursor-pointer"
        >
          {mobileMenuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="border-t border-ivory-200/10 bg-forest-950/98 px-4 pb-6 pt-4 backdrop-blur-lg lg:hidden"
          >
            <nav aria-label="قائمة الجوال" className="flex flex-col gap-1">
              {PROJECT_CONFIG.navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  className="rounded-xl px-4 py-3 text-base font-medium text-ivory-100 transition-colors hover:bg-forest-800/80 hover:text-bronze-400"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="mt-4 border-t border-ivory-200/10 pt-4">
              <Button
                variant="primary"
                fullWidth
                onClick={() => {
                  setMobileMenuOpen(false);
                  onBookClick();
                }}
              >
                {PROJECT_CONFIG.headerCta}
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}