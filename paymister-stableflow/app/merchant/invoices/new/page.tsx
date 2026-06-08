import { cashflowPolicy, demoMerchant, getPrimaryInvoice } from "@/lib/demo-data";
import { formatCurrency } from "@/lib/format";
import { ButtonLink, Card, PageHeader, cn, focusRing } from "@/components/ui-kit";

const fieldClass =
  "min-h-10 w-full rounded-md border border-border bg-surface px-3 py-2 text-sm text-foreground shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const labelClass = "text-sm font-semibold text-foreground";

export default function NewInvoicePage() {
  const seedInvoice = getPrimaryInvoice();

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      <PageHeader
        eyebrow="New invoice"
        title="Create a token-settled invoice"
        description="Capture customer details, USD value, token checkout options, and stable settlement preferences in one flow."
        actions={
          <ButtonLink href={`/checkout/${seedInvoice.id}`} variant="secondary">
            Preview seed checkout
          </ButtonLink>
        }
      />

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1.1fr)_minmax(360px,0.9fr)]">
        <Card>
          <form action={`/checkout/${seedInvoice.id}`} method="get" className="space-y-6">
            <fieldset className="space-y-4">
              <legend className="text-lg font-semibold text-foreground">
                Customer
              </legend>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label htmlFor="customer-name" className={labelClass}>
                    Customer name *
                  </label>
                  <input
                    id="customer-name"
                    name="customerName"
                    type="text"
                    autoComplete="organization"
                    defaultValue={seedInvoice.customerName}
                    required
                    className={fieldClass}
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="customer-email" className={labelClass}>
                    Billing email *
                  </label>
                  <input
                    id="customer-email"
                    name="customerEmail"
                    type="email"
                    autoComplete="email"
                    defaultValue={seedInvoice.customerEmail}
                    required
                    spellCheck={false}
                    className={fieldClass}
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <label htmlFor="customer-wallet" className={labelClass}>
                  Customer wallet
                </label>
                <input
                  id="customer-wallet"
                  name="customerWallet"
                  type="text"
                  autoComplete="off"
                  spellCheck={false}
                  defaultValue={seedInvoice.customerWallet}
                  className={fieldClass}
                />
                <p className="text-xs leading-5 text-muted-foreground">
                  Optional for invoices sent by email; required for wallet-gated checkout.
                </p>
              </div>
            </fieldset>

            <fieldset className="space-y-4 border-t border-border pt-6">
              <legend className="text-lg font-semibold text-foreground">
                Invoice
              </legend>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label htmlFor="invoice-title" className={labelClass}>
                    Invoice title *
                  </label>
                  <input
                    id="invoice-title"
                    name="title"
                    type="text"
                    autoComplete="off"
                    defaultValue={seedInvoice.title}
                    required
                    className={fieldClass}
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="invoice-amount" className={labelClass}>
                    Amount in USD *
                  </label>
                  <input
                    id="invoice-amount"
                    name="amountUsd"
                    type="text"
                    inputMode="decimal"
                    pattern="[0-9]+(\\.[0-9]{1,2})?"
                    defaultValue={String(seedInvoice.totalUsd)}
                    required
                    className={fieldClass}
                  />
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label htmlFor="due-date" className={labelClass}>
                    Due date *
                  </label>
                  <input
                    id="due-date"
                    name="dueDate"
                    type="date"
                    defaultValue="2026-06-15"
                    required
                    className={fieldClass}
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="settlement-asset" className={labelClass}>
                    Stable settlement asset
                  </label>
                  <select
                    id="settlement-asset"
                    name="settlementAsset"
                    defaultValue={cashflowPolicy.settlementAsset}
                    className={fieldClass}
                  >
                    <option value="USDC">USDC</option>
                    <option value="PYUSD">PYUSD</option>
                  </select>
                </div>
              </div>
              <div className="space-y-1.5">
                <label htmlFor="memo" className={labelClass}>
                  Memo
                </label>
                <textarea
                  id="memo"
                  name="memo"
                  rows={4}
                  defaultValue={seedInvoice.memo}
                  className={cn(fieldClass, "min-h-28")}
                />
              </div>
            </fieldset>

            <fieldset className="space-y-4 border-t border-border pt-6">
              <legend className="text-lg font-semibold text-foreground">
                Checkout tokens
              </legend>
              <div className="grid gap-3 sm:grid-cols-3">
                {seedInvoice.acceptedTokens.map((token) => (
                  <label
                    key={token.symbol}
                    className="flex min-h-16 cursor-pointer items-start gap-3 rounded-lg border border-border bg-surface-subtle p-3 text-sm"
                  >
                    <input
                      type="checkbox"
                      name="acceptedTokens"
                      value={token.symbol}
                      defaultChecked
                      className={cn("mt-1 h-4 w-4 accent-primary", focusRing)}
                    />
                    <span>
                      <span className="font-semibold text-foreground">
                        {token.symbol}
                      </span>
                      <span className="mt-1 block leading-5 text-muted-foreground">
                        {token.settlementRoute}
                      </span>
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset className="space-y-4 border-t border-border pt-6">
              <legend className="text-lg font-semibold text-foreground">
                Cashflow policy
              </legend>
              <label className="flex min-h-12 items-start gap-3 rounded-lg border border-border bg-surface-subtle p-3 text-sm">
                <input
                  type="radio"
                  name="policy"
                  value={cashflowPolicy.id}
                  defaultChecked
                  className={cn("mt-1 h-4 w-4 accent-primary", focusRing)}
                />
                <span>
                  <span className="font-semibold text-foreground">
                    {cashflowPolicy.name}
                  </span>
                  <span className="mt-1 block leading-5 text-muted-foreground">
                    Settle to {cashflowPolicy.settlementAsset}, reserve taxes,
                    and keep the balance ready for merchant-defined rules.
                  </span>
                </span>
              </label>
            </fieldset>

            <div className="flex flex-col gap-3 border-t border-border pt-6 sm:flex-row">
              <button
                type="submit"
                className={cn(
                  "inline-flex min-h-10 items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90",
                  focusRing,
                )}
              >
                Create preview
              </button>
              <ButtonLink href="/merchant/dashboard" variant="ghost">
                Save draft
              </ButtonLink>
            </div>
          </form>
        </Card>

        <div className="space-y-5">
          <Card>
            <h2 className="text-lg font-semibold text-foreground">
              Draft preview
            </h2>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between gap-4 border-t border-border pt-3">
                <dt className="text-muted-foreground">Merchant</dt>
                <dd className="font-semibold text-foreground">
                  {demoMerchant.businessName}
                </dd>
              </div>
              <div className="flex justify-between gap-4 border-t border-border pt-3">
                <dt className="text-muted-foreground">Customer</dt>
                <dd className="font-semibold text-foreground">
                  {seedInvoice.customerName}
                </dd>
              </div>
              <div className="flex justify-between gap-4 border-t border-border pt-3">
                <dt className="text-muted-foreground">Invoice value</dt>
                <dd className="font-semibold text-foreground">
                  {formatCurrency(seedInvoice.totalUsd)}
                </dd>
              </div>
              <div className="flex justify-between gap-4 border-t border-border pt-3">
                <dt className="text-muted-foreground">Settlement</dt>
                <dd className="font-semibold text-foreground">
                  {seedInvoice.settlement.asset}
                </dd>
              </div>
            </dl>
          </Card>
          <Card>
            <h2 className="text-lg font-semibold text-foreground">
              Merchant decides allocation
            </h2>
            <p className="mt-1 text-sm leading-5 text-muted-foreground">
              Allocation rules are not preset in this phase. The merchant can
              decide fund routing after invoice payment and stable settlement.
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
}
