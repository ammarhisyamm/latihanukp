import { cn } from "@/lib/utils";

type TaksaLogoProps = {
  /** Tampilkan sub-label "Persiapan UKP" di bawah wordmark. */
  showSubtitle?: boolean;
  /** Hanya tampilkan ikon T (mis. saat sidebar diciutkan). */
  iconOnly?: boolean;
  className?: string;
};

/**
 * Logo Opsi 1 — Dynamic "T" Mark dua warna (royal blue + cobalt)
 * dipadukan wordmark geometris bersih "Taksa".
 */
export function TaksaLogo({
  showSubtitle = false,
  iconOnly = false,
  className,
}: TaksaLogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <svg
        viewBox="0 0 36 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Taksa"
        className="size-7 shrink-0"
      >
        {/* Dynamic slanted T stem (royal blue #1E4B9D) */}
        <path
          d="M5.2 2H17.6C19.8 2 21.7 3.2 22.7 5.1L25.4 10.3C26.2 11.9 26.2 13.8 25.4 15.4L17.9 30H8.7L15.6 16.4C16.3 15 15.3 13.3 13.7 13.3H1.5L5.2 2Z"
          fill="#1E4B9D"
        />
        {/* Dynamic slanted top-right wing (bright cobalt #3B82F6) */}
        <path
          d="M21.5 2H34.5L30.8 13.3H26.4C24.2 13.3 22.3 12.1 21.3 10.2L17.8 3.5C17.3 2.6 18 2 19 2H21.5Z"
          fill="#3B82F6"
        />
      </svg>
      {!iconOnly && (
        <span className="flex flex-col leading-none">
          <span className="text-[19px] font-bold tracking-[-0.03em] text-foreground">Taksa</span>
          {showSubtitle && (
            <span className="mt-0.5 text-[10px] font-medium tracking-wide text-muted-foreground">
              Persiapan UKP
            </span>
          )}
        </span>
      )}
    </span>
  );
}
