import { cashflowPolicy, getPrimaryInvoice } from "@/lib/demo-data";
import { formatCurrency, formatPercent } from "@/lib/format";
import { PolicySummary } from "@/components/policy-summary";
import { ButtonLink, Card, PageHeader, cn, focusRing } from "@/components/ui-kit";

export default function MerchantPolicyPage() {
  const invoice = getPrimaryInvoice();
  const modelRows = [
    ["Settlement asset", cashflowPolicy.settlementAsset],
    ["Convert tokens", cashflowPolicy.convertTokens.join(", ")],
    ["Tax reserve", formatPercent(cashflowPolicy.taxReservePercentage)],
    ["Stable reserve", formatPercent(cashflowPolicy.stableReservePercentage)],
    ["Operating sweep", formatPercent(cashflowPolicy.operatingSweepPercentage)],
    ["Payout cadence", cashflowPolicy.payoutCadence],
  ];

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      <PageHeader
        eyebrow="Merchant policy"
        title="Cashflow autopilot"
        description="StableFlow policy converts volatile token receipts, settles stable value, and keeps merchant reserves on target."
        actions={
          <ButtonLink href={`/checkout/${invoice.id}`} variant="secondary">
            Test on checkout
          </ButtonLink>
        }
      />

      <section className="grid gap-5 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
        <Card>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-foreground">
                Autopilot state
              </h2>
              <p className="mt-1 max-w-xl text-sm leading-6 text-muted-foreground">
                This demo policy is active for every seeded invoice and applies
                immediately after stable settlement.
              </p>
            </div>
            <label className="flex min-h-10 items-center gap-3 rounded-md border border-border bg-surface-subtle px-3 py-2 text-sm font-semibold text-foreground">
              <input
                type="checkbox"
                checked={cashflowPolicy.autopilotEnabled}
                readOnly
                aria-label="Autopilot enabled"
                className={cn("h-4 w-4 accent-primary", focusRing)}
              />
              On
            </label>
          </div>

          <dl className="mt-6 grid gap-3 text-sm sm:grid-cols-2">
            {modelRows.map(([label, value]) => (
              <div key={label} className="border-t border-border pt-3">
                <dt className="text-muted-foreground">{label}</dt>
                <dd className="mt-1 font-semibold text-foreground">{value}</dd>
              </div>
            ))}
          </dl>
        </Card>

        <Card>
          <h2 className="text-lg font-semibold text-foreground">
            Policy rules
          </h2>
          <p className="mt-1 text-sm leading-5 text-muted-foreground">
            Rules define the cashflow model judges see in checkout and receipts.
          </p>
          <div className="mt-5">
            <PolicySummary policy={cashflowPolicy} />
          </div>
        </Card>
      </section>

      <section className="grid gap-5 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
        <Card>
          <h2 className="text-lg font-semibold text-foreground">
            Allocation policy
          </h2>
          <p className="mt-1 text-sm leading-5 text-muted-foreground">
            Allocation rules are intentionally unconfigured for now. The
            merchant will decide recipients and percentages in a later workflow.
          </p>
          <div className="mt-5 rounded-lg border border-dashed border-border bg-surface-subtle p-4">
            <p className="text-sm font-semibold text-foreground">
              No allocation rules active
            </p>
            <p className="mt-1 text-sm leading-5 text-muted-foreground">
              Paid invoice value stays available in the merchant balance until
              the merchant creates an allocation rule.
            </p>
          </div>
        </Card>

        <Card>
          <h2 className="text-lg font-semibold text-foreground">
            Settlement guardrails
          </h2>
          <div className="mt-4 divide-y divide-border">
            <div className="py-3">
              <p className="text-sm font-semibold text-foreground">
                Stable buffer
              </p>
              <p className="mt-1 text-sm leading-5 text-muted-foreground">
                Owner payouts pause until treasury stays above{" "}
                {formatCurrency(cashflowPolicy.minStableReserveUsd)}.
              </p>
            </div>
            <div className="py-3">
              <p className="text-sm font-semibold text-foreground">
                Quote lock
              </p>
              <p className="mt-1 text-sm leading-5 text-muted-foreground">
                Token quotes route to stable settlement at confirmation so the
                merchant reports USD value.
              </p>
            </div>
            <div className="py-3">
              <p className="text-sm font-semibold text-foreground">
                Allocation control
              </p>
              <p className="mt-1 text-sm leading-5 text-muted-foreground">
                Recipients and percentages are selected by the merchant before
                any distribution runs.
              </p>
            </div>
          </div>
        </Card>
      </section>
    </div>
  );
}
