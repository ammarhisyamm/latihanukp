import type { ReactNode } from "react";
import type { QueryClient } from "@tanstack/react-query";
import { createRootRouteWithContext, HeadContent, Link, Outlet, Scripts } from "@tanstack/react-router";
import { UkpShell } from "@/components/ukp-shell";
import appCss from "../styles.css?url";

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [{ charSet: "utf-8" }, { name: "viewport", content: "width=device-width, initial-scale=1" }],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap",
      },
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg?v=3" },
      { rel: "shortcut icon", href: "/favicon.svg?v=3" },
    ],
  }),
  shellComponent: ({ children }: { children: ReactNode }) => (
    <html lang="id">
      <head><HeadContent /></head>
      <body>{children}<Scripts /></body>
    </html>
  ),
  component: () => <UkpShell><Outlet /></UkpShell>,
  notFoundComponent: () => (
    <div className="space-y-3">
      <h1 className="text-3xl font-bold">Halaman tidak ditemukan</h1>
      <Link to="/ukp" className="text-primary underline">Kembali ke TAKSA</Link>
    </div>
  ),
});
