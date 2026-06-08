import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { ChevronRightIcon } from "lucide-react"

export function SiteHeader() {
  return (
    <header className="flex h-14 shrink-0 items-center gap-2 border-b border-border bg-background">
      <div className="flex w-full items-center gap-1 px-4 lg:gap-2 lg:px-6">
        <SidebarTrigger className="-ml-1" />
        <Separator
          orientation="vertical"
          className="mx-2 data-[orientation=vertical]:h-4"
        />
        <nav className="flex items-center gap-2 text-sm">
          <Link href="/merchant/dashboard" className="text-muted-foreground hover:text-foreground transition-colors">
            PayMister
          </Link>
          <ChevronRightIcon className="size-4 text-muted-foreground" />
          <span className="text-foreground font-medium">Dashboard</span>
        </nav>
        <div className="ml-auto">
          <Link href="/merchant/invoices/new">
            <Button size="sm">
              New Invoice
            </Button>
          </Link>
        </div>
      </div>
    </header>
  )
}
