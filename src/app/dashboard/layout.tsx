"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

const navigation = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "Settings", href: "/dashboard/settings" },
  { label: "Users", href: "/dashboard/users" },
  { label: "Products", href: "/dashboard/products" },
];

export default function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  const pathname = usePathname();
  const breadcrumbs = pathname
    .split("/")
    .filter(Boolean);

  return (
    <div className="flex h-[calc(100vh-4.25rem)] min-h-0 flex-none">
      <aside className="hidden w-56 shrink-0 flex-col border-r bg-background md:flex">
        <div className="flex h-16 items-center gap-2 border-b px-5">
          <span className="flex size-8 items-center justify-center rounded-md bg-primary text-sm font-semibold text-primary-foreground">
            S
          </span>
          <div>
            <p className="text-sm font-semibold">Shadcnblocks</p>
            <p className="text-xs text-muted-foreground">Build your app</p>
          </div>
        </div>
        <nav aria-label="Dashboard navigation" className="flex-1 space-y-1 p-3">
          <p className="px-3 pb-1 pt-2 text-xs font-medium text-muted-foreground">
            Overview
          </p>
          {navigation.map(({ label, href }) => {
            const isActive =
              pathname === href ||
              (href !== "/dashboard" && pathname.startsWith(`${href}/`));

            return (
              <Link
                key={href}
                href={href}
                aria-current={isActive ? "page" : undefined}
                className={`block rounded-md px-3 py-2 text-sm transition-colors ${
                  isActive
                    ? "bg-muted font-medium text-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                {label}
              </Link>
            );
          })}
        </nav>
        <Link
          href="/contact"
          className="border-t px-5 py-4 text-sm text-muted-foreground hover:text-foreground"
        >
          Support Center
        </Link>
      </aside>

      <div className="flex min-h-0 min-w-0 flex-1 flex-col">
        <header className="flex min-h-14 items-center gap-3 border-b px-4 md:px-6">
          <nav aria-label="Breadcrumb" className="flex min-w-0 items-center gap-2 text-sm">
            <Link
              href="/dashboard"
              className="shrink-0 text-muted-foreground hover:text-foreground"
            >
              Overview
            </Link>
            {breadcrumbs.map((breadcrumb, index) => (
              <span
                key={`${breadcrumb}-${index}`}
                className={`truncate ${
                  index === breadcrumbs.length - 1
                    ? "font-medium text-foreground"
                    : "text-muted-foreground"
                }`}
              >
                <span aria-hidden="true" className="mr-2 text-muted-foreground">
                  /
                </span>
                {breadcrumb}
              </span>
            ))}
          </nav>
        </header>

        <main className="min-h-0 min-w-0 flex-1 overflow-y-auto bg-muted/30 p-4 md:p-6">
          <div className="min-h-full rounded-xl bg-background p-4 md:p-6">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
