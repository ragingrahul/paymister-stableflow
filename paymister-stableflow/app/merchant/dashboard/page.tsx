"use client"

import { useState } from "react"
import Link from "next/link"
import { demoInvoices } from "@/lib/demo-data"
import {
  formatCurrency,
  formatDate,
  formatToken,
} from "@/lib/format"
import { InvoiceStatusBadge } from "@/components/invoice-status-badge"
import { MerchantSalesOrdersChart } from "@/components/merchant-sales-orders-chart"
import { SectionCards } from "@/components/section-cards"
import { Card } from "@/components/ui/card"
import { cn, focusRing } from "@/components/ui-kit"
import { Copy, Check } from "lucide-react"

type FilterTab = "all" | "open" | "paid" | "overdue"

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<FilterTab>("all")
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const filteredInvoices = demoInvoices.filter((invoice) => {
    if (activeTab === "all") return true
    if (activeTab === "open") return invoice.status === "open"
    if (activeTab === "paid") return invoice.status === "paid" || invoice.status === "settled"
    if (activeTab === "overdue") return invoice.status === "overdue"
    return true
  })

  const copyCheckoutLink = (invoiceId: string) => {
    const link = `${window.location.origin}/checkout/${invoiceId}`
    navigator.clipboard.writeText(link)
    setCopiedId(invoiceId)
    setTimeout(() => setCopiedId(null), 2000)
  }

  const tabs: Array<{ label: string; value: FilterTab; count: number }> = [
    {
      label: "All",
      value: "all",
      count: demoInvoices.length,
    },
    {
      label: "Open",
      value: "open",
      count: demoInvoices.filter((inv) => inv.status === "open").length,
    },
    {
      label: "Paid",
      value: "paid",
      count: demoInvoices.filter(
        (inv) => inv.status === "paid" || inv.status === "settled"
      ).length,
    },
    {
      label: "Overdue",
      value: "overdue",
      count: demoInvoices.filter((inv) => inv.status === "overdue").length,
    },
  ]

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-semibold text-foreground">Dashboard</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Manage your invoices, track payments, and monitor settlement status.
        </p>
      </div>

      <SectionCards />

      <MerchantSalesOrdersChart />

      <Card className="p-0">
        <div className="border-b border-border px-6 py-4">
          <h2 className="text-lg font-semibold text-foreground">Invoices</h2>
          <div className="mt-4 flex gap-1 border-b border-border">
            {tabs.map((tab) => (
              <button
                key={tab.value}
                onClick={() => setActiveTab(tab.value)}
                className={cn(
                  "px-3 py-2 text-sm font-medium transition-colors border-b-2 -mb-[2px]",
                  activeTab === tab.value
                    ? "border-b-primary text-foreground"
                    : "border-b-transparent text-muted-foreground hover:text-foreground"
                )}
              >
                {tab.label} ({tab.count})
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          {filteredInvoices.length === 0 ? (
            <div className="p-8 text-center">
              <p className="text-muted-foreground">No invoices found</p>
            </div>
          ) : (
            <table className="w-full min-w-[900px] text-left text-sm">
              <caption className="sr-only">Invoice list</caption>
              <thead className="border-b border-border bg-muted/50 text-xs text-muted-foreground">
                <tr>
                  <th scope="col" className="px-6 py-3 font-semibold">
                    Invoice
                  </th>
                  <th scope="col" className="px-6 py-3 font-semibold">
                    Customer
                  </th>
                  <th scope="col" className="px-6 py-3 font-semibold">
                    Amount
                  </th>
                  <th scope="col" className="px-6 py-3 font-semibold">
                    Payment Token
                  </th>
                  <th scope="col" className="px-6 py-3 font-semibold">
                    Due Date
                  </th>
                  <th scope="col" className="px-6 py-3 font-semibold">
                    Status
                  </th>
                  <th scope="col" className="px-6 py-3 font-semibold">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredInvoices.map((invoice) => {
                  const quote =
                    invoice.acceptedTokens.find(
                      (token) => token.symbol === invoice.preferredToken
                    ) ?? invoice.acceptedTokens[0]

                  return (
                    <tr
                      key={invoice.id}
                      className="hover:bg-muted/30 transition-colors"
                    >
                      <td className="px-6 py-4">
                        <p className="font-semibold text-foreground">
                          {invoice.number}
                        </p>
                        <p className="mt-0.5 text-xs text-muted-foreground">
                          {invoice.title}
                        </p>
                      </td>
                      <td className="px-6 py-4">
                        <p className="font-medium text-foreground">
                          {invoice.customerName}
                        </p>
                        <p className="mt-0.5 text-xs text-muted-foreground">
                          {invoice.customerEmail}
                        </p>
                      </td>
                      <td className="px-6 py-4 font-semibold text-foreground">
                        {formatCurrency(invoice.totalUsd)}
                      </td>
                      <td className="px-6 py-4">
                        <p className="font-medium text-foreground">
                          {formatToken(quote.symbol, quote.amount)}
                        </p>
                        <p className="mt-0.5 text-xs text-muted-foreground">
                          Checkout
                        </p>
                      </td>
                      <td className="px-6 py-4 text-muted-foreground">
                        {formatDate(invoice.dueAt)}
                      </td>
                      <td className="px-6 py-4">
                        <InvoiceStatusBadge status={invoice.status} />
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex gap-2">
                          {invoice.status === "open" && (
                            <button
                              onClick={() => copyCheckoutLink(invoice.id)}
                              className={cn(
                                "inline-flex min-h-9 items-center gap-1.5 rounded-md px-3 text-xs font-semibold transition-colors",
                                copiedId === invoice.id
                                  ? "bg-green-100 text-green-900 dark:bg-green-950 dark:text-green-300"
                                  : "bg-muted text-muted-foreground hover:bg-primary hover:text-primary-foreground",
                                focusRing
                              )}
                              title="Copy checkout link"
                            >
                              {copiedId === invoice.id ? (
                                <>
                                  <Check className="size-3.5" />
                                  Copied
                                </>
                              ) : (
                                <>
                                  <Copy className="size-3.5" />
                                  Copy Link
                                </>
                              )}
                            </button>
                          )}
                          <Link
                            href={
                              invoice.status === "open"
                                ? `/checkout/${invoice.id}`
                                : `/receipt/${invoice.id}`
                            }
                            className={cn(
                              "inline-flex min-h-9 items-center rounded-md px-3 text-xs font-semibold transition-colors bg-muted text-muted-foreground hover:bg-primary hover:text-primary-foreground",
                              focusRing
                            )}
                          >
                            {invoice.status === "open" ? "Pay" : "Receipt"}
                          </Link>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          )}
        </div>
      </Card>
    </div>
  )
}
