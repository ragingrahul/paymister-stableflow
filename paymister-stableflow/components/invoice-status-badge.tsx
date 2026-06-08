import type { InvoiceStatus, PolicyRuleState } from "@/lib/types";
import { cn } from "@/components/ui-kit";

const invoiceStyles: Record<InvoiceStatus, string> = {
  draft: "bg-muted text-muted-foreground",
  open: "bg-accent/15 text-accent-foreground",
  paid: "bg-primary/10 text-primary",
  settled: "bg-success/10 text-success",
  overdue: "bg-danger/10 text-danger",
};

const invoiceLabels: Record<InvoiceStatus, string> = {
  draft: "Draft",
  open: "Open",
  paid: "Paid",
  settled: "Settled",
  overdue: "Overdue",
};

const ruleStyles: Record<PolicyRuleState, string> = {
  active: "bg-success/10 text-success",
  watching: "bg-accent/15 text-accent-foreground",
  paused: "bg-muted text-muted-foreground",
};

export function InvoiceStatusBadge({ status }: { status: InvoiceStatus }) {
  return (
    <span
      className={cn(
        "inline-flex min-h-7 items-center rounded-md px-2.5 text-xs font-semibold",
        invoiceStyles[status],
      )}
    >
      {invoiceLabels[status]}
    </span>
  );
}

export function RuleStateBadge({ state }: { state: PolicyRuleState }) {
  return (
    <span
      className={cn(
        "inline-flex min-h-7 items-center rounded-md px-2.5 text-xs font-semibold capitalize",
        ruleStyles[state],
      )}
    >
      {state}
    </span>
  );
}
