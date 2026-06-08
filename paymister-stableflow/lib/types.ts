export type TokenSymbol = "USDC" | "USDT" | "SUI" | "DEEP";

export type InvoiceStatus = "draft" | "open" | "paid" | "settled" | "overdue";

export type PaymentStatus = "awaiting_payment" | "confirmed";

export type SettlementStatus = "forecast" | "settled";

export type PolicyRuleState = "active" | "watching" | "paused";

export interface Merchant {
  id: string;
  businessName: string;
  ownerName: string;
  location: string;
  category: string;
  supportEmail: string;
  treasuryWallet: string;
  stableTreasury: string;
  operatingWallet: string;
}

export interface InvoiceLineItem {
  id: string;
  label: string;
  quantity: number;
  unitPriceUsd: number;
}

export interface TokenQuote {
  symbol: TokenSymbol;
  network: "Sui";
  amount: number;
  usdRate: number;
  settlementRoute: string;
}

export interface Payment {
  id: string;
  status: PaymentStatus;
  token: TokenSymbol;
  amount: number;
  usdValue: number;
  payerWallet: string;
  receivedAt: string;
  confirmations: number;
  txDigest: string;
}

export interface Settlement {
  status: SettlementStatus;
  asset: "USDC" | "USDT";
  grossUsd: number;
  feeUsd: number;
  netUsd: number;
  stableRate: number;
  destination: string;
  settledAt?: string;
  settlementTx?: string;
}

export interface Invoice {
  id: string;
  number: string;
  merchantId: string;
  customerName: string;
  customerEmail: string;
  customerWallet: string;
  title: string;
  memo: string;
  status: InvoiceStatus;
  createdAt: string;
  dueAt: string;
  lineItems: InvoiceLineItem[];
  subtotalUsd: number;
  taxUsd: number;
  totalUsd: number;
  acceptedTokens: TokenQuote[];
  preferredToken: TokenSymbol;
  payment?: Payment;
  settlement: Settlement;
  policyActions: string[];
}

export interface CashflowRule {
  id: string;
  label: string;
  description: string;
  value: string;
  state: PolicyRuleState;
}

export interface CashflowPolicy {
  id: string;
  merchantId: string;
  name: string;
  autopilotEnabled: boolean;
  settlementAsset: "USDC" | "USDT";
  convertTokens: TokenSymbol[];
  stableReservePercentage: number;
  taxReservePercentage: number;
  operatingSweepPercentage: number;
  minStableReserveUsd: number;
  payoutCadence: string;
  rules: CashflowRule[];
}

export interface ProductStory {
  appName: string;
  oneLinePitch: string;
  demoUserStory: string[];
}

export interface ReceiptSnapshot {
  invoice: Invoice;
  payment: Payment;
  settlement: Settlement;
  policyActions: string[];
}
