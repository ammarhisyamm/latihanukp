import { Link } from "@tanstack/react-router";
import { BookOpen } from "lucide-react";
import type { ReactNode } from "react";

export function UkpShell({ children }: { children: ReactNode }) {
  return (
    <div className="ukp-shell flex min-h-svh flex-col bg-background text-foreground">
      <a
        href="#ukp-content"
        className="sr-only focus:not-sr-only focus:absolute focus:bg-card focus:p-2"
      >
        Lewati ke materi
      </a>
      <header className="sticky top-0 z-30 border-b bg-card/95 backdrop-blur-sm">
        <div className="mx-auto flex min-h-14 max-w-5xl items-center justify-between gap-2 px-4 py-2 sm:min-h-16 sm:px-8 sm:py-3">
          <Link to="/ukp" className="inline-flex shrink-0 items-center gap-2 font-semibold">
            <BookOpen className="size-5 text-primary" aria-hidden="true" />
            <span>Belajar UKP</span>
          </Link>
          <nav aria-label="Navigasi utama" className="flex items-center gap-0.5 text-sm sm:gap-1">
            {(["a", "b", "c"] as const).map((level) => (
              <Link
                key={level}
                to="/ukp/$level"
                params={{ level }}
                activeOptions={{ exact: false }}
                className="rounded-md px-2 py-2 whitespace-nowrap text-muted-foreground transition-colors hover:bg-muted hover:text-foreground sm:px-2.5"
                activeProps={{ className: "bg-muted font-semibold text-foreground" }}
              >
                <span className="sm:hidden">UKP {level.toUpperCase()}</span>
                <span className="hidden sm:inline">Tingkat {level.toUpperCase()}</span>
              </Link>
            ))}
            <Link
              to="/ukp/rujukan"
              className="rounded-md px-2 py-2 whitespace-nowrap text-muted-foreground transition-colors hover:bg-muted hover:text-foreground sm:px-2.5"
              activeProps={{ className: "bg-muted font-semibold text-foreground" }}
            >
              Rujukan
            </Link>
          </nav>
        </div>
      </header>
      <main
        id="ukp-content"
        tabIndex={-1}
        className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:px-8 sm:py-10"
      >
        {children}
      </main>
      <footer className="border-t bg-card/60">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2 px-4 py-5 text-sm text-muted-foreground sm:px-8">
          <p>Rujukan materi · Booklet UKP Tingkat A dan B, Oktober 2026</p>
          <Link to="/ukp/rujukan" className="text-primary underline underline-offset-4">
            Kisi-kisi & sumber aturan
          </Link>
        </div>
      </footer>
    </div>
  );
}
