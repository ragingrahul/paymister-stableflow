import {
  cashflowPolicy,
  demoInvoices,
  getInvoiceById,
} from "@/lib/demo-data";
import {
  compactAddress,
  formatCurrency,
  formatDate,
  formatToken,
} from "@/lib/format";
import { InvoiceStatusBadge } from "@/components/invoice-status-badge";
import { PublicPaymentShell } from "@/components/public-payment-shell";
import { ButtonLink, Card, EmptyState } from "@/components/ui-kit";

export function generateStaticParams() {
  return demoInvoices.map((invoice) => ({
    invoiceId: invoice.id,
  }));
}

export default async function CheckoutPage({
  params,
}: {
  params: Promise<{ invoiceId: string }>;
}) {
  const { invoiceId } = await params;
  const invoice = getInvoiceById(invoiceId);

  if (!invoice) {
    return (
      <PublicPaymentShell>
        <EmptyState
          title="Invoice not found"
          description="This demo invoice link does not match the seed data. Open the merchant dashboard to choose an available invoice."
          action={
            <ButtonLink href="/merchant/dashboard" variant="secondary">
              Back to dashboard
            </ButtonLink>
          }
        />
      </PublicPaymentShell>
    );
  }

  return (
    <PublicPaymentShell>
      <div className="space-y-6">
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(340px,0.55fr)]">
          <Card>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-sm font-semibold text-primary">
                  {invoice.number}
                </p>
                <h1 className="mt-2 text-3xl font-semibold text-foreground md:text-4xl">
                  {invoice.title}
                </h1>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">
                  {invoice.memo}
                </p>
              </div>
              <InvoiceStatusBadge status={invoice.status} />
            </div>

            <div className="mt-6 grid gap-4 border-y border-border py-5 sm:grid-cols-3">
              <div>
                <p className="text-sm text-muted-foreground">Bill to</p>
                <p className="mt-1 font-semibold text-foreground">
                  {invoice.customerName}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {invoice.customerEmail}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Due</p>
                <p className="mt-1 font-semibold text-foreground">
                  {formatDate(invoice.dueAt)}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Stable settlement</p>
                <p className="mt-1 font-semibold text-foreground">
                  {invoice.settlement.asset} to{" "}
                  <span className="font-mono">
                    {compactAddress(invoice.settlement.destination)}
                  </span>
                </p>
              </div>
            </div>

            <div className="mt-6 overflow-x-auto">
              <table className="w-full min-w-[560px] text-left text-sm">
                <caption className="sr-only">Invoice line items</caption>
                <thead className="border-b border-border text-xs text-muted-foreground">
                  <tr>
                    <th scope="col" className="pb-3 pr-4 font-semibold">
                      Item
                    </th>
                    <th scope="col" className="pb-3 pr-4 font-semibold">
                      Qty
                    </th>
                    <th scope="col" className="pb-3 pr-4 font-semibold">
                      Unit
                    </th>
                    <th scope="col" className="pb-3 font-semibold">
                      Amount
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {invoice.lineItems.map((item) => (
                    <tr key={item.id}>
                      <td className="py-3 pr-4 font-medium text-foreground">
                        {item.label}
                      </td>
                      <td className="py-3 pr-4 text-muted-foreground">
                        {item.quantity}
                      </td>
                      <td className="py-3 pr-4 text-muted-foreground">
                        {formatCurrency(item.unitPriceUsd)}
                      </td>
                      <td className="py-3 font-semibold text-foreground">
                        {formatCurrency(item.quantity * item.unitPriceUsd)}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="border-t border-border">
                    <th scope="row" colSpan={3} className="pt-4 pr-4 text-right">
                      Total
                    </th>
                    <td className="pt-4 text-lg font-semibold text-foreground">
                      {formatCurrency(invoice.totalUsd)}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </Card>

          <div className="space-y-5">
            <Card>
              <h2 className="text-lg font-semibold text-foreground">
                Pay with token
              </h2>
              <p className="mt-1 text-sm leading-5 text-muted-foreground">
                Choose a token; Maya still receives stable settlement.
              </p>
              <div className="mt-5 space-y-3">
                {invoice.acceptedTokens.map((quote, index) => (
                  <div
                    key={quote.symbol}
                    className="rounded-lg border border-border bg-surface-subtle p-4"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-sm font-semibold text-foreground">
                          {formatToken(quote.symbol, quote.amount)}
                        </p>
                        <p className="mt-1 text-xs leading-5 text-muted-foreground">
                          {quote.settlementRoute}
                        </p>
                      </div>
                      <p className="text-xs font-semibold text-muted-foreground">
                        Sui Network
                      </p>
                    </div>
                    <ButtonLink
                      href={`/receipt/${invoice.id}`}
                      className="mt-4 w-full"
                      variant={index === 0 ? "primary" : "secondary"}
                    >
                      Pay {quote.symbol}
                    </ButtonLink>
                  </div>
                ))}
              </div>
            </Card>

            <Card>
              <h2 className="text-lg font-semibold text-foreground">
                Settlement preview
              </h2>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex justify-between gap-4 border-t border-border pt-3">
                  <dt className="text-muted-foreground">Gross value</dt>
                  <dd className="font-semibold text-foreground">
                    {formatCurrency(invoice.settlement.grossUsd)}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 border-t border-border pt-3">
                  <dt className="text-muted-foreground">Network and swap fee</dt>
                  <dd className="font-semibold text-foreground">
                    {formatCurrency(invoice.settlement.feeUsd)}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 border-t border-border pt-3">
                  <dt className="text-muted-foreground">Merchant receives</dt>
                  <dd className="font-semibold text-foreground">
                    {formatCurrency(invoice.settlement.netUsd)}{" "}
                    {invoice.settlement.asset}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 border-t border-border pt-3">
                  <dt className="text-muted-foreground">Autopilot</dt>
                  <dd className="font-semibold text-foreground">
                    {cashflowPolicy.autopilotEnabled ? "Armed" : "Off"}
                  </dd>
                </div>
              </dl>
            </Card>
          </div>
        </div>

        <Card>
          <h2 className="text-lg font-semibold text-foreground">
            Allocation after payment
          </h2>
          <p className="mt-1 text-sm leading-5 text-muted-foreground">
            PayMister does not allocate this invoice automatically. Once payment
            is confirmed, the merchant can choose whether to allocate funds.
          </p>
          <div className="mt-5 rounded-lg border border-dashed border-border bg-surface-subtle p-4 text-sm text-muted-foreground">
            No merchant allocation rules are active for this invoice.
          </div>
        </Card>
      </div>
    </PublicPaymentShell>
  );
}
