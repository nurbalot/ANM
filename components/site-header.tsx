"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/", label: "Главная" },
  { href: "/anime", label: "Аниме" },
  { href: "/collections", label: "Подборки" },
  { href: "/about", label: "О проекте" }
];

function isActive(pathname: string, href: string) {
  if (href === "/") {
    return pathname === "/";
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/68 shadow-[0_10px_40px_rgba(0,0,0,0.18)] backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-3 px-4 py-3 sm:flex-row sm:items-center sm:gap-4 sm:px-6 lg:px-8">
        <Link href="/" className="focus-ring group flex items-center gap-3 rounded-pill">
          <span className="grid h-10 w-10 place-items-center rounded-md border border-border-strong bg-surface-strong shadow-glow-pink transition group-hover:border-pink/60">
            <span className="bg-gradient-primary bg-clip-text text-lg font-extrabold text-transparent">A</span>
          </span>
          <span className="leading-tight">
            <span className="block bg-gradient-primary bg-clip-text font-display text-lg font-extrabold uppercase text-transparent drop-shadow-[0_0_16px_rgba(249,168,212,0.22)]">
              ANM
            </span>
            <span className="hidden text-xs font-medium text-text-muted sm:block">рекомендации без занудства</span>
          </span>
        </Link>

        <nav className="grid w-full grid-cols-2 gap-2 text-sm font-medium sm:flex sm:w-auto sm:flex-wrap sm:justify-end">
          {navItems.map((item) => {
            const active = isActive(pathname, item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={[
                  "btn focus-ring w-full px-3.5 py-2 text-center text-sm sm:w-auto",
                  active
                    ? "btn-primary"
                    : "btn-secondary"
                ].join(" ")}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
