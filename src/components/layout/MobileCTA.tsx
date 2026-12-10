"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CalendarCheck, FileText } from "lucide-react";
import type { LeadActionType } from "@/types/lead";

interface MobileCTAProps {
  onSelectAction: (action: LeadActionType) => void;
}

export function MobileCTA({ onSelectAction }: MobileCTAProps) {
  const [visible, setVisible] = useState(false);
  const [formInView, setFormInView] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 420);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    const formEl = document.getElementById("lead-form");
    let observer: IntersectionObserver | null = null;
    if (formEl && "IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        ([entry]) => {
          setFormInView(entry.isIntersecting);
        },
        { threshold: 0.15 }
      );
      observer.observe(formEl);
    }

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer?.disconnect();
    };
  }, []);

  const shouldShow = visible && !formInView;

  return (
    <AnimatePresence>
      {shouldShow && (
        <motion.div
          initial={prefersReducedMotion ? false : { y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={prefersReducedMotion ? undefined : { y: 80, opacity: 0 }}
          transition={{ duration: 0.28, ease: "easeOut" }}
          className="fixed inset-x-0 bottom-0 z-40 border-t border-ivory-200/15 bg-forest-950/95 px-3 py-2.5 backdrop-blur-md shadow-2xl lg:hidden"
        >
          <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => onSelectAction("brochure")}
              className="flex items-center justify-center gap-2 rounded-full border border-ivory-200/30 bg-forest-900 px-3 py-2.5 text-xs sm:text-sm font-medium text-ivory-50 transition-colors active:scale-98 cursor-pointer"
            >
              <FileText className="h-4 w-4 text-bronze-400" aria-hidden="true" />
              <span>اطلب البروشور</span>
            </button>

            <button
              type="button"
              onClick={() => onSelectAction("viewing")}
              className="flex items-center justify-center gap-2 rounded-full bg-bronze-500 px-3 py-2.5 text-xs sm:text-sm font-medium text-ivory-50 shadow-sm transition-colors active:scale-98 cursor-pointer"
            >
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              <span>احجز معاينة</span>
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}