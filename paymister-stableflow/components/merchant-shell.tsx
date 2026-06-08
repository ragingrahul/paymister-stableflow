import Link from "next/link";
import type { ReactNode } from "react";
import { demoMerchant } from "@/lib/demo-data";
import { cn, focusRing } from "@/components/ui-kit";

const navItems = [
  { href: "/merchant/dashboard", label: "Dashboard" },
  { href: "/merchant/invoices/new", label: "New invoice" },
  { href: "/merchant/policy", label: "Policy" },
  { href: "/checkout/inv-1007", label: "Checkout demo" },
];

export function MerchantShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="flex min-h-screen flex-col md:flex-row">
        <aside className="border-b border-border bg-surface md:w-64 md:border-b-0 md:border-r">
          <div className="px-4 py-6 md:px-5">
            <Link
              href="/merchant/dashboard"
              className={cn("block rounded-md", focusRing)}
            >
              <p className="text-3xl font-semibold text-primary">
                PayMister
              </p>
              <p className="mt-1 text-sm leading-5 text-muted-foreground">
                StableFlow
              </p>
            </Link>
          </div>

          <nav
            aria-label="Merchant"
            className="flex gap-2 overflow-x-auto border-t border-border px-4 py-3 md:flex-col md:overflow-visible md:px-3"
          >
            {navItems.map((item, index) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "inline-flex min-h-10 shrink-0 items-center rounded-md px-3 text-sm font-medium transition-colors hover:bg-muted hover:text-primary",
                  index === 0
                    ? "bg-muted text-primary"
                    : "text-muted-foreground",
                  focusRing,
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden border-t border-border p-5 md:block">
            <p className="text-xs font-semibold uppercase text-muted-foreground">
              Demo merchant
            </p>
            <p className="mt-2 text-sm font-semibold text-foreground">
              {demoMerchant.businessName}
            </p>
            <p className="mt-1 text-sm leading-5 text-muted-foreground">
              {demoMerchant.category}
            </p>
          </div>
        </aside>

        <main className="flex-1 px-4 py-4 md:px-8 lg:px-10">
          <header className="mb-8 flex flex-col gap-3 rounded-lg bg-surface px-4 py-3 shadow-[0_8px_24px_rgba(20,24,31,0.04)] sm:flex-row sm:items-center sm:justify-between">
            <label className="flex min-h-10 flex-1 items-center gap-3 rounded-md bg-background px-3 text-sm text-muted-foreground">
              <span aria-hidden="true">Search</span>
              <input
                type="search"
                name="search"
                placeholder="Search invoices"
                aria-label="Search invoices"
                className="min-h-10 flex-1 bg-transparent text-foreground placeholder:text-muted-foreground focus-visible:outline-none"
              />
            </label>
            <div className="flex items-center justify-between gap-3 sm:justify-end">
              <div className="text-right">
                <p className="text-sm font-semibold text-foreground">
                  {demoMerchant.businessName}
                </p>
                <p className="text-xs text-muted-foreground">
                  Merchant account
                </p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
                MP
              </div>
            </div>
          </header>
          {children}
        </main>
      </div>
    </div>
  );
}
