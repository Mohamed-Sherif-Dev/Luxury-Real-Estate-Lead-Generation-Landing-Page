import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "start" | "center";
  theme?: "light" | "dark";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "start",
  theme = "light",
  className,
}: SectionHeadingProps) {
  const isCentered = align === "center";
  const isDark = theme === "dark";

  return (
    <div
      className={cn(
        "max-w-3xl",
        isCentered ? "mx-auto text-center" : "text-start",
        className
      )}
    >
      {eyebrow && (
        <div
          className={cn(
            "mb-3 inline-flex items-center gap-3 text-xs sm:text-sm font-medium tracking-wider",
            isDark ? "text-bronze-400" : "text-bronze-600",
            isCentered && "justify-center"
          )}
        >
          <span
            aria-hidden="true"
            className={cn(
              "h-px w-8",
              isDark ? "bg-bronze-400/70" : "bg-bronze-500/80"
            )}
          />
          <span>{eyebrow}</span>
        </div>
      )}

      <h2
        className={cn(
          "text-2xl sm:text-3xl lg:text-4xl font-semibold leading-snug tracking-tight",
          isDark ? "text-ivory-50" : "text-forest-900"
        )}
      >
        {title}
      </h2>

      {description && (
        <p
          className={cn(
            "mt-4 text-base sm:text-lg leading-relaxed",
            isDark ? "text-ivory-200/80" : "text-charcoal-500"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}