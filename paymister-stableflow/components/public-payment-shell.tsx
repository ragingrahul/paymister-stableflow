import Link from "next/link";
import type { ReactNode } from "react";
import { demoMerchant, productStory } from "@/lib/demo-data";
import { cn, focusRing } from "@/components/ui-kit";

export function PublicPaymentShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border bg-surface">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between md:px-6">
          <Link
            href="/merchant/dashboard"
            className={cn("rounded-md", focusRing)}
          >
            <p className="text-lg font-semibold">{productStory.appName}</p>
            <p className="text-sm text-muted-foreground">
              {demoMerchant.businessName}
            </p>
          </Link>
          <nav aria-label="Payment" className="flex flex-wrap gap-2">
            <Link
              href="/checkout/inv-1007"
              className={cn(
                "inline-flex min-h-10 items-center rounded-md px-3 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground",
                focusRing,
              )}
            >
              Checkout
            </Link>
            <Link
              href="/receipt/inv-1007"
              className={cn(
                "inline-flex min-h-10 items-center rounded-md px-3 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground",
                focusRing,
              )}
            >
              Receipt
            </Link>
            <Link
              href="/merchant/dashboard"
              className={cn(
                "inline-flex min-h-10 items-center rounded-md px-3 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground",
                focusRing,
              )}
            >
              Merchant
            </Link>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-6 md:px-6 lg:py-8">
        {children}
      </main>
    </div>
  );
}
