import type { CashflowPolicy } from "@/lib/types";
import { formatCurrency, formatPercent } from "@/lib/format";
import { RuleStateBadge } from "@/components/invoice-status-badge";

export function PolicySummary({ policy }: { policy: CashflowPolicy }) {
  return (
    <div className="space-y-5">
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <p className="text-sm text-muted-foreground">Settlement asset</p>
          <p className="mt-1 text-lg font-semibold text-foreground">
            {policy.settlementAsset}
          </p>
        </div>
        <div>
          <p className="text-sm text-muted-foreground">Autopilot</p>
          <p className="mt-1 text-lg font-semibold text-foreground">
            {policy.autopilotEnabled ? "On" : "Off"}
          </p>
        </div>
        <div>
          <p className="text-sm text-muted-foreground">Stable reserve</p>
          <p className="mt-1 text-lg font-semibold text-foreground">
            {formatPercent(policy.stableReservePercentage)}
          </p>
        </div>
        <div>
          <p className="text-sm text-muted-foreground">Minimum buffer</p>
          <p className="mt-1 text-lg font-semibold text-foreground">
            {formatCurrency(policy.minStableReserveUsd)}
          </p>
        </div>
      </div>

      <div className="border-t border-border pt-4">
        <p className="text-sm font-semibold text-foreground">Policy rules</p>
        <div className="mt-3 divide-y divide-border">
          {policy.rules.map((rule) => (
            <div
              key={rule.id}
              className="flex flex-col gap-3 py-3 sm:flex-row sm:items-start sm:justify-between"
            >
              <div>
                <p className="text-sm font-medium text-foreground">
                  {rule.label}
                </p>
                <p className="mt-1 max-w-xl text-sm leading-5 text-muted-foreground">
                  {rule.description}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <span className="text-sm font-semibold text-foreground">
                  {rule.value}
                </span>
                <RuleStateBadge state={rule.state} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
