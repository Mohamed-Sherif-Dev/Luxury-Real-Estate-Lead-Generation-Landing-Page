"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "forest" | "outlineLight" | "outlineDark" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface BaseProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
}

interface ButtonAsButton extends BaseProps {
  href?: undefined;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  onClick?: () => void;
  ariaLabel?: string;
}

interface ButtonAsLink extends BaseProps {
  href: string;
  onClick?: () => void;
  ariaLabel?: string;
}

type ButtonProps = ButtonAsButton | ButtonAsLink;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-bronze-500 text-ivory-50 hover:bg-bronze-600 shadow-sm shadow-bronze-700/20 border border-bronze-400/30",
  forest:
    "bg-forest-900 text-ivory-50 hover:bg-forest-800 shadow-sm border border-forest-700",
  outlineLight:
    "bg-transparent text-ivory-50 border border-ivory-200/45 hover:bg-ivory-50/10 hover:border-ivory-100",
  outlineDark:
    "bg-transparent text-forest-900 border border-forest-900/25 hover:bg-forest-900 hover:text-ivory-50",
  ghost:
    "bg-transparent text-charcoal-700 hover:text-forest-900 hover:bg-ivory-200/70",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-sm gap-2",
  md: "px-6 py-3 text-sm sm:text-base gap-2.5",
  lg: "px-8 py-3.5 text-base gap-3",
};

export function Button(props: ButtonProps) {
  const prefersReducedMotion = useReducedMotion();
  const {
    children,
    variant = "primary",
    size = "md",
    fullWidth = false,
    className,
    ariaLabel,
  } = props;

  const classes = cn(
    "inline-flex items-center justify-center rounded-full font-medium tracking-wide transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze-500 cursor-pointer select-none",
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    fullWidth && "w-full",
    className
  );

  const motionProps = prefersReducedMotion
    ? {}
    : {
        whileHover: { y: -1 },
        whileTap: { scale: 0.985 },
        transition: { duration: 0.2, ease: "easeOut" as const },
      };

  if (props.href !== undefined) {
    return (
      <motion.a
        href={props.href}
        onClick={props.onClick}
        aria-label={ariaLabel}
        className={classes}
        {...motionProps}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={props.type ?? "button"}
      disabled={props.disabled}
      onClick={props.onClick}
      aria-label={ariaLabel}
      className={cn(
        classes,
        props.disabled && "opacity-60 cursor-not-allowed pointer-events-none"
      )}
      {...motionProps}
    >
      {children}
    </motion.button>
  );
}