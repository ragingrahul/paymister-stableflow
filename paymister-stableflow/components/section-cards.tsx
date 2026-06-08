"use client"

import { demoInvoices } from "@/lib/demo-data"
import { formatCompactCurrency } from "@/lib/format"
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export function SectionCards() {
  const openInvoices = demoInvoices.filter((inv) => inv.status === "open")
  const paidInvoices = demoInvoices.filter(
    (inv) => inv.status === "paid" || inv.status === "settled"
  )
  const overdueInvoices = demoInvoices.filter(
    (inv) => inv.status === "overdue"
  )

  const pendingValue = openInvoices.reduce((sum, inv) => sum + inv.totalUsd, 0)
  const collectedValue = paidInvoices.reduce((sum, inv) => sum + inv.totalUsd, 0)

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
      <Card>
        <CardHeader className="pb-2">
          <CardDescription className="text-xs font-medium uppercase">
            Total Invoices
          </CardDescription>
          <CardTitle className="text-3xl font-semibold">
            {demoInvoices.length}
          </CardTitle>
          <p className="mt-2 text-xs text-muted-foreground">
            {openInvoices.length} open · {overdueInvoices.length} overdue
          </p>
        </CardHeader>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardDescription className="text-xs font-medium uppercase">
            Pending
          </CardDescription>
          <CardTitle className="text-3xl font-semibold">
            {formatCompactCurrency(pendingValue)}
          </CardTitle>
          <p className="mt-2 text-xs text-muted-foreground">
            Awaiting customer payment
          </p>
        </CardHeader>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardDescription className="text-xs font-medium uppercase">
            Collected
          </CardDescription>
          <CardTitle className="text-3xl font-semibold">
            {formatCompactCurrency(collectedValue)}
          </CardTitle>
          <p className="mt-2 text-xs text-muted-foreground">
            Confirmed or settled
          </p>
        </CardHeader>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardDescription className="text-xs font-medium uppercase">
            Overdue
          </CardDescription>
          <CardTitle className="text-3xl font-semibold">
            {overdueInvoices.length}
          </CardTitle>
          <p className="mt-2 text-xs text-muted-foreground">
            {overdueInvoices.length > 0 ? "Needs attention" : "All current"}
          </p>
        </CardHeader>
      </Card>
    </div>
  )
}
