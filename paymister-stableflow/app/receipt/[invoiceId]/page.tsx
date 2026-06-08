import {
  demoInvoices,
  getInvoiceById,
  getReceiptSnapshot,
} from "@/lib/demo-data";
import {
  compactAddress,
  formatCurrency,
  formatDateTime,
  formatToken,
} from "@/lib/format";
import { PublicPaymentShell } from "@/components/public-payment-shell";
import { ButtonLink, Card, EmptyState } from "@/components/ui-kit";

export function generateStaticParams() {
  return demoInvoices.map((invoice) => ({
    invoiceId: invoice.id,
  }));
}

export default async function ReceiptPage({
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
          title="Receipt not found"
          description="This demo receipt link does not match the seed data. Open the merchant dashboard to choose an available invoice."
          action={
            <ButtonLink href="/merchant/dashboard" variant="secondary">
              Back to dashboard
            </ButtonLink>
          }
        />
      </PublicPaymentShell>
    );
  }

  const receipt = getReceiptSnapshot(invoice);

  return (
    <PublicPaymentShell>
      <div className="space-y-6">
        <Card>
          <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <p className="text-sm font-semibold text-success">
                Payment confirmed
              </p>
              <h1 className="mt-2 text-3xl font-semibold text-foreground md:text-4xl">
                Receipt for {receipt.invoice.number}
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">
                {receipt.payment.token} was received on Sui, settled into{" "}
                {receipt.settlement.asset}, and left available for merchant
                allocation.
              </p>
            </div>
            <div className="rounded-lg bg-success/10 px-4 py-3 text-sm font-semibold text-success">
              Settled
            </div>
          </div>

          <dl className="mt-6 grid gap-4 border-t border-border pt-5 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <dt className="text-sm text-muted-foreground">Token paid</dt>
              <dd className="mt-1 text-lg font-semibold text-foreground">
                {formatToken(receipt.payment.token, receipt.payment.amount)}
              </dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">Stable settled</dt>
              <dd className="mt-1 text-lg font-semibold text-foreground">
                {formatCurrency(receipt.settlement.netUsd)}{" "}
                {receipt.settlement.asset}
              </dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">Received</dt>
              <dd className="mt-1 text-lg font-semibold text-foreground">
                {formatDateTime(receipt.payment.receivedAt)}
              </dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">Confirmations</dt>
              <dd className="mt-1 text-lg font-semibold text-foreground">
                {receipt.payment.confirmations}
              </dd>
            </div>
          </dl>
        </Card>

        <div className="grid gap-5 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <Card>
            <h2 className="text-lg font-semibold text-foreground">
              Settlement receipt
            </h2>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between gap-4 border-t border-border pt-3">
                <dt className="text-muted-foreground">Customer</dt>
                <dd className="font-semibold text-foreground">
                  {receipt.invoice.customerName}
                </dd>
              </div>
              <div className="flex justify-between gap-4 border-t border-border pt-3">
                <dt className="text-muted-foreground">Gross USD value</dt>
                <dd className="font-semibold text-foreground">
                  {formatCurrency(receipt.settlement.grossUsd)}
                </dd>
              </div>
              <div className="flex justify-between gap-4 border-t border-border pt-3">
                <dt className="text-muted-foreground">Settlement fee</dt>
                <dd className="font-semibold text-foreground">
                  {formatCurrency(receipt.settlement.feeUsd)}
                </dd>
              </div>
              <div className="flex justify-between gap-4 border-t border-border pt-3">
                <dt className="text-muted-foreground">Treasury</dt>
                <dd className="font-mono text-xs font-semibold text-foreground">
                  {compactAddress(receipt.settlement.destination)}
                </dd>
              </div>
              <div className="flex justify-between gap-4 border-t border-border pt-3">
                <dt className="text-muted-foreground">Tx digest</dt>
                <dd className="font-mono text-xs font-semibold text-foreground">
                  {compactAddress(receipt.payment.txDigest)}
                </dd>
              </div>
              <div className="flex justify-between gap-4 border-t border-border pt-3">
                <dt className="text-muted-foreground">Settlement tx</dt>
                <dd className="font-mono text-xs font-semibold text-foreground">
                  {compactAddress(receipt.settlement.settlementTx ?? "pending")}
                </dd>
              </div>
            </dl>
          </Card>

          <Card>
            <h2 className="text-lg font-semibold text-foreground">
              Merchant allocation
            </h2>
            <p className="mt-1 text-sm leading-5 text-muted-foreground">
              No automatic allocation was executed. The merchant can decide allocation
              rules after settlement.
            </p>
            <div className="mt-5 rounded-lg border border-dashed border-border bg-surface-subtle p-4 text-sm text-muted-foreground">
              Funds remain available in the merchant balance.
            </div>
          </Card>
        </div>

        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <Card>
            <h2 className="text-lg font-semibold text-foreground">
              Autopilot actions
            </h2>
            <ul className="mt-4 divide-y divide-border">
              {receipt.policyActions.map((action) => (
                <li key={action} className="flex gap-3 py-3">
                  <span
                    aria-hidden="true"
                    className="mt-1 h-3 w-3 shrink-0 rounded-full bg-success"
                  />
                  <span className="text-sm leading-5 text-muted-foreground">
                    {action}
                  </span>
                </li>
              ))}
            </ul>
          </Card>
          <Card>
            <h2 className="text-lg font-semibold text-foreground">
              Allocation state
            </h2>
            <p className="mt-1 text-sm leading-5 text-muted-foreground">
              This receipt confirms payment and stable value. Distribution rules
              remain under merchant control.
            </p>
            <div className="mt-5 rounded-lg border border-dashed border-border bg-surface-subtle p-4 text-sm text-muted-foreground">
              No allocation workflow has been run for this receipt.
            </div>
          </Card>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/merchant/dashboard">Back to dashboard</ButtonLink>
          <ButtonLink href="/merchant/invoices/new" variant="secondary">
            Create another invoice
          </ButtonLink>
        </div>
      </div>
    </PublicPaymentShell>
  );
}
