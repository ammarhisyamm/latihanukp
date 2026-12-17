import { useEffect, useState, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  BookMarked,
  Calculator,
  ChevronRight,
  GraduationCap,
  Home,
  Layers,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  Shuffle,
  Trophy,
  X,
  Zap,
} from "lucide-react";
import { TaksaLogo } from "@/components/taksa-logo";
import { Button } from "@/components/ui/button";
import { isUkpLevel, ukpTopics, type UkpLevel, type UkpTopic } from "@/lib/ukp";
import { cn } from "@/lib/utils";

function parseLocation(pathname: string) {
  const parts = pathname.split("/").filter(Boolean); // e.g. ["ukp", "b", "pph-badan", "materi"]
  const maybeLevel = parts[1];
  const level: UkpLevel | undefined =
    maybeLevel && isUkpLevel(maybeLevel) ? maybeLevel : undefined;
  const sub = parts[2];
  const tail = parts[3];

  const crumbs: { label: string; to?: string }[] = [{ label: "Taksa", to: "/ukp" }];
  if (maybeLevel === "rujukan") {
    crumbs.push({ label: "Rujukan & Kisi-kisi" });
  } else if (level) {
    crumbs.push({ label: `Tingkat ${level.toUpperCase()}`, to: `/ukp/${level}` });
    if (sub === "campuran") crumbs.push({ label: "Latihan & Simulasi" });
    else if (sub === "tryout") crumbs.push({ label: "Tryout CAT" });
    else if (sub === "kilat") crumbs.push({ label: "Rangkuman Kilat" });
    else if (sub && sub in ukpTopics) {
      const title = ukpTopics[sub as UkpTopic].title;
      crumbs.push({
        label: title,
        ...(tail === "materi" ? { to: `/ukp/${level}/${sub}` } : {}),
      });
      if (tail === "materi") crumbs.push({ label: "Rangkuman & Hafalan" });
    }
  } else {
    crumbs.push({ label: "Beranda" });
  }
  return { level, sub, crumbs };
}

export function UkpShell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const searchStr = useRouterState({ select: (state) => state.location.searchStr });
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { level, sub, crumbs } = parseLocation(pathname);
  const activeLevel: UkpLevel = level ?? "b";

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname, searchStr]);

  const isMode = (mode: string) => sub === "campuran" && searchStr.includes(`mode=${mode}`);

  const sidebarContent = (isCompact: boolean) => (
    <div className="flex h-full flex-col gap-5">
      {/* Brand header */}
      <div
        className={cn(
          "flex h-14 items-center px-3",
          isCompact ? "justify-center" : "justify-between",
        )}
      >
        <Link
          to="/ukp"
          aria-label="Taksa — Persiapan UKP"
          className="inline-flex items-center transition-opacity hover:opacity-85"
        >
          <TaksaLogo iconOnly={isCompact} />
        </Link>
        {!isCompact && (
          <button
            type="button"
            onClick={() => setCollapsed(true)}
            aria-label="Ciutkan sidebar"
            className="hidden size-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-card hover:text-foreground lg:inline-flex"
          >
            <PanelLeftClose className="size-4" aria-hidden="true" />
          </button>
        )}
        <button
          type="button"
          onClick={() => setMobileOpen(false)}
          aria-label="Tutup menu"
          className="inline-flex size-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-card hover:text-foreground lg:hidden"
        >
          <X className="size-4" aria-hidden="true" />
        </button>
      </div>

      {isCompact && (
        <div className="hidden justify-center lg:flex">
          <button
            type="button"
            onClick={() => setCollapsed(false)}
            aria-label="Bentangkan sidebar"
            className="inline-flex size-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-card hover:text-foreground"
          >
            <PanelLeftOpen className="size-4" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Navigation groups */}
      <nav aria-label="Navigasi utama" className="flex flex-1 flex-col gap-4 overflow-y-auto px-2.5">
        <section aria-labelledby="nav-group-main" className="flex flex-col gap-1">
          {!isCompact && (
            <h2
              id="nav-group-main"
              className="px-2.5 pb-1 text-[11px] font-semibold tracking-wider text-muted-foreground uppercase"
            >
              Menu Utama
            </h2>
          )}
          <NavItem
            to="/ukp"
            icon={<Home />}
            label="Beranda"
            compact={isCompact}
            active={pathname === "/ukp" || pathname === "/"}
          />
          {(["a", "b", "c"] as const).map((lvl) => (
            <NavItem
              key={lvl}
              to={`/ukp/${lvl}`}
              icon={<Layers />}
              label={`Tingkat ${lvl.toUpperCase()}`}
              compact={isCompact}
              active={level === lvl && !sub}
              badge={lvl === "c" ? "9" : lvl === "b" ? "8" : "5"}
            />
          ))}
        </section>

        <section
          aria-labelledby="nav-group-modes"
          className="flex flex-col gap-1 border-t border-border/70 pt-4"
        >
          {!isCompact && (
            <div className="flex items-center justify-between px-2.5 pb-1">
              <h2
                id="nav-group-modes"
                className="text-[11px] font-semibold tracking-wider text-muted-foreground uppercase"
              >
                Mode Belajar
              </h2>
              <span className="rounded bg-primary/10 px-1.5 py-0.5 text-[10px] leading-none font-semibold text-primary">
                UKP {activeLevel.toUpperCase()}
              </span>
            </div>
          )}
          <NavItem
            to={`/ukp/${activeLevel}/campuran?mode=simulasi`}
            icon={<GraduationCap />}
            label="Simulasi CAT"
            compact={isCompact}
            active={isMode("simulasi")}
            badge="100"
          />
          <NavItem
            to={`/ukp/${activeLevel}/tryout`}
            icon={<Trophy />}
            label="Tryout CAT"
            compact={isCompact}
            active={sub === "tryout"}
            badge="12"
          />
          <NavItem
            to={`/ukp/${activeLevel}/campuran?mode=latihan`}
            icon={<Shuffle />}
            label="Latihan Fleksibel"
            compact={isCompact}
            active={isMode("latihan")}
          />
          <NavItem
            to={`/ukp/${activeLevel}/kilat`}
            icon={<Zap />}
            label="Rangkuman Kilat"
            compact={isCompact}
            active={sub === "kilat"}
          />
          <NavItem
            to={`/ukp/${activeLevel}/campuran?mode=hitung`}
            icon={<Calculator />}
            label="Drill Hitung"
            compact={isCompact}
            active={isMode("hitung")}
          />
        </section>

        <section
          aria-labelledby="nav-group-other"
          className="flex flex-col gap-1 border-t border-border/70 pt-4"
        >
          {!isCompact && (
            <h2
              id="nav-group-other"
              className="px-2.5 pb-1 text-[11px] font-semibold tracking-wider text-muted-foreground uppercase"
            >
              Lainnya
            </h2>
          )}
          <NavItem
            to="/ukp/rujukan"
            icon={<BookMarked />}
            label="Rujukan & Kisi-kisi"
            compact={isCompact}
            active={pathname === "/ukp/rujukan"}
          />
        </section>
      </nav>

      {/* Bottom quick CTA card (Finpoint style) */}
      {!isCompact && (
        <div className="px-2.5 pb-3">
          <div className="rounded-xl border bg-card p-3.5 shadow-xs">
            <div className="flex items-center gap-2.5">
              <span
                className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary"
                aria-hidden="true"
              >
                <GraduationCap className="size-4" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold text-foreground">
                  Siap Uji CAT UKP {activeLevel.toUpperCase()}?
                </p>
                <p className="text-[11px] text-muted-foreground tabular-nums">
                  100 soal · {activeLevel === "a" ? "200" : "180"} menit
                </p>
              </div>
            </div>
            <Button size="sm" asChild className="mt-3 w-full">
              <Link
                to="/ukp/$level/campuran"
                params={{ level: activeLevel }}
                search={{ mode: "simulasi" }}
              >
                Mulai Simulasi
              </Link>
            </Button>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div className="ukp-shell flex min-h-svh overflow-x-clip bg-background text-foreground">
      <a
        href="#ukp-content"
        className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-card focus:p-2"
      >
        Lewati ke materi
      </a>

      {/* Desktop Left Sidebar */}
      <aside
        className={cn(
          "hidden shrink-0 transition-[width] duration-200 lg:sticky lg:top-0 lg:block lg:h-svh",
          collapsed ? "lg:w-[70px]" : "lg:w-64",
        )}
      >
        {sidebarContent(collapsed)}
      </aside>

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <button
            type="button"
            aria-label="Tutup menu latar"
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 bg-foreground/25 backdrop-blur-[1px]"
          />
          <aside className="relative z-10 flex h-full w-72 max-w-[85vw] flex-col bg-background shadow-xl">
            {sidebarContent(false)}
          </aside>
        </div>
      )}

      {/* Main Inset Panel */}
      <div className="flex min-w-0 flex-1 flex-col lg:p-3 lg:pl-0">
        <div className="flex min-h-svh flex-1 flex-col bg-card lg:min-h-0 lg:rounded-2xl lg:border lg:shadow-xs">
          {/* Top Breadcrumb / Mobile Header Bar */}
          <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center justify-between gap-2 border-b bg-card/95 px-3 backdrop-blur-sm sm:gap-3 sm:px-6 lg:rounded-t-2xl">
            <div className="flex min-w-0 items-center gap-2.5">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Buka menu navigasi"
                className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg border bg-background text-foreground hover:bg-muted lg:hidden"
              >
                <Menu className="size-4" aria-hidden="true" />
              </button>
              <Link to="/ukp" className="lg:hidden">
                <TaksaLogo />
              </Link>
              <nav
                aria-label="Breadcrumb"
                className="hidden min-w-0 items-center gap-1.5 text-sm lg:flex"
              >
                {crumbs.map((crumb, i) => {
                  const last = i === crumbs.length - 1;
                  return (
                    <span key={crumb.label} className="flex min-w-0 items-center gap-1.5">
                      {i > 0 && (
                        <ChevronRight
                          className="size-3.5 shrink-0 text-muted-foreground/60"
                          aria-hidden="true"
                        />
                      )}
                      {crumb.to && !last ? (
                        <Link
                          to={crumb.to}
                          className="truncate text-muted-foreground transition-colors hover:text-foreground"
                        >
                          {crumb.label}
                        </Link>
                      ) : (
                        <span className="truncate font-medium text-foreground">{crumb.label}</span>
                      )}
                    </span>
                  );
                })}
              </nav>
            </div>

            <div
              role="group"
              aria-label="Pindah tingkat UKP"
              className="inline-flex shrink-0 items-center gap-0.5 rounded-lg border bg-muted/60 p-0.5 text-xs"
            >
              {(["a", "b", "c"] as const).map((lvl) => (
                <Link
                  key={lvl}
                  to="/ukp/$level"
                  params={{ level: lvl }}
                  aria-label={`UKP Tingkat ${lvl.toUpperCase()}`}
                  aria-current={level === lvl ? "page" : undefined}
                  className={cn(
                    "inline-flex h-7 items-center rounded-md px-2 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35 sm:px-2.5",
                    level === lvl
                      ? "bg-primary font-semibold text-primary-foreground shadow-xs"
                      : "text-muted-foreground hover:bg-card/80 hover:text-foreground",
                  )}
                >
                  <span className="sm:hidden">{lvl.toUpperCase()}</span>
                  <span className="hidden sm:inline">UKP {lvl.toUpperCase()}</span>
                </Link>
              ))}
            </div>
          </header>

          <main
            id="ukp-content"
            tabIndex={-1}
            className="mx-auto w-full max-w-5xl flex-1 px-3.5 py-5 outline-none sm:px-7 sm:py-8"
          >
            {children}
          </main>

          <footer className="border-t px-3.5 py-4 text-xs text-muted-foreground sm:px-7">
            <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-1.5 sm:flex-row sm:items-center sm:gap-2">
              <p>Taksa · Persiapan UKP Tingkat A, B, dan C</p>
              <Link to="/ukp/rujukan" className="font-medium text-primary underline underline-offset-4">
                Kisi-kisi & sumber aturan
              </Link>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
}

function NavItem({
  to,
  icon,
  label,
  active,
  compact,
  badge,
}: {
  to: string;
  icon: ReactNode;
  label: string;
  active: boolean;
  compact: boolean;
  badge?: string;
}) {
  return (
    <Link
      to={to}
      aria-current={active ? "page" : undefined}
      title={compact ? label : undefined}
      className={cn(
        "group flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35",
        compact && "justify-center px-0",
        active
          ? "border border-primary/20 bg-primary/[0.08] font-semibold text-primary shadow-[0_1px_2px_rgba(30,75,157,0.06)]"
          : "border border-transparent text-muted-foreground hover:bg-card hover:text-foreground",
      )}
    >
      <span
        className={cn(
          "shrink-0 [&_svg]:size-4",
          active ? "text-primary" : "text-muted-foreground group-hover:text-foreground",
        )}
        aria-hidden="true"
      >
        {icon}
      </span>
      {!compact && <span className="min-w-0 flex-1 truncate">{label}</span>}
      {!compact && badge && (
        <span
          className={cn(
            "inline-flex h-5 min-w-6 items-center justify-center rounded-md px-1.5 text-[11px] leading-none font-semibold tabular-nums",
            active
              ? "bg-primary text-primary-foreground"
              : "border bg-card text-muted-foreground",
          )}
        >
          {badge}
        </span>
      )}
    </Link>
  );
}
