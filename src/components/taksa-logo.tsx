import { cn } from "@/lib/utils";

type TaksaLogoProps = {
  variant?: "nav" | "hero";
  className?: string;
};

/**
 * Heavy geometric block wordmark untuk TAKSA · Persiapan UKP.
 * Terinspirasi gaya Swiss modernist block wordmark (tebal, padat, garis aksen bawah).
 */
export function TaksaLogo({ variant = "nav", className }: TaksaLogoProps) {
  const isHero = variant === "hero";

  return (
    <span
      className={cn(
        "inline-flex flex-col items-end select-none",
        isHero ? "gap-1.5" : "gap-0.5",
        className,
      )}
    >
      <svg
        viewBox="0 0 134 33"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="TAKSA"
        className={cn("block w-auto text-foreground", isHero ? "h-10 sm:h-12" : "h-5 sm:h-[22px]")}
      >
        {/* T */}
        <path d="M0 0H24V9.5H16.8V28H7.2V9.5H0V0Z" fill="currentColor" />
        {/* A */}
        <path d="M31.5 0H42.5L51.5 28H40.8L37 18.2L33.2 28H22.5L31.5 0Z" fill="currentColor" />
        {/* K */}
        <path
          d="M53.5 0H63V10.8L71.2 0H80.5L69.5 13.8L81 28H71.2L63 17.2V28H53.5V0Z"
          fill="currentColor"
        />
        {/* S */}
        <path
          d="M104 0H89.5C84.2 0 80.5 3.3 80.5 8C80.5 12.4 83.6 15.2 89.2 16L95.2 16.9C96.4 17.1 97 17.6 97 18.5C97 19.4 96.2 19.8 94.8 19.8H80.5V28H96C101.5 28 105 24.7 105 19.8C105 15.2 101.8 12.5 96.2 11.7L90.2 10.8C89 10.6 88.5 10.1 88.5 9.2C88.5 8.4 89.2 8 90.4 8H104V0Z"
          fill="currentColor"
        />
        {/* A */}
        <path d="M114 0H125L134 28H123.3L119.5 18.2L115.7 28H105L114 0Z" fill="currentColor" />
        {/* Signature geometric accent bar */}
        <rect x="80.5" y="30.5" width="53.5" height="2.5" rx="1" fill="var(--primary)" />
      </svg>
      <span
        className={cn(
          "leading-none font-semibold tracking-[0.14em] text-muted-foreground uppercase",
          isHero ? "text-[11px] sm:text-xs" : "text-[8px] sm:text-[9px]",
        )}
      >
        Persiapan UKP
      </span>
    </span>
  );
}
