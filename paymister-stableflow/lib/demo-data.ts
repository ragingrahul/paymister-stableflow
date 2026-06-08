import type {
  CashflowPolicy,
  Invoice,
  Merchant,
  Payment,
  ProductStory,
  ReceiptSnapshot,
  Settlement,
  TokenQuote,
  TokenSymbol,
} from "@/lib/types";

export const productStory: ProductStory = {
  appName: "PayMister StableFlow",
  oneLinePitch:
    "Accept token payments, settle into stablecoins, and route cashflow automatically.",
  demoUserStory: [
    "Maya issues an invoice from her merchant dashboard.",
    "Her customer pays the invoice with a Sui token.",
    "PayMister locks the USD value, settles Maya in USDC, and lets her decide cashflow rules later.",
  ],
};

export const demoMerchant: Merchant = {
  id: "mrc-maya-gear",
  businessName: "Maya Gear Studio",
  ownerName: "Maya Patel",
  location: "Austin, TX",
  category: "Outdoor equipment supplier",
  supportEmail: "billing@mayagear.example",
  treasuryWallet: "0x7e2e4e65cee2398a1bab7e7c3da89c83ecaf3d9d",
  stableTreasury: "0x1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b",
  operatingWallet: "0x4f3e2d1c0b9a8f7e6d5c4b3a2f1e0d9c8b7a6f5e",
};

export const cashflowPolicy: CashflowPolicy = {
  id: "pol-stableflow-main",
  merchantId: demoMerchant.id,
  name: "StableFlow autopilot",
  autopilotEnabled: true,
  settlementAsset: "USDC",
  convertTokens: ["SUI", "DEEP"],
  stableReservePercentage: 20,
  taxReservePercentage: 15,
  operatingSweepPercentage: 60,
  minStableReserveUsd: 5000,
  payoutCadence: "Every Friday at 16:00 local time",
  rules: [
    {
      id: "rule-convert",
      label: "Convert volatile receipts",
      description: "SUI and DEEP payments are quoted at checkout and settled to USDC via DeepBook.",
      value: "100% above invoice value",
      state: "active",
    },
    {
      id: "rule-tax",
      label: "Reserve tax",
      description: "Move a fixed share of every paid invoice into the tax reserve.",
      value: "15%",
      state: "active",
    },
    {
      id: "rule-ops",
      label: "Sweep operating funds",
      description: "Send working capital to the operating wallet after reserve checks.",
      value: "60%",
      state: "active",
    },
    {
      id: "rule-buffer",
      label: "Maintain stable buffer",
      description: "Keep a minimum USDC runway before owner payouts are released.",
      value: "$5,000 minimum",
      state: "watching",
    },
  ],
};

function roundMoney(value: number) {
  return Math.round(value * 100) / 100;
}

const SUI_USD_RATE = 3.5;
const DEEP_USD_RATE = 0.25;

function makeTokenQuotes(totalUsd: number): TokenQuote[] {
  return [
    {
      symbol: "SUI",
      network: "Sui",
      amount: roundMoney(totalUsd / SUI_USD_RATE),
      usdRate: SUI_USD_RATE,
      settlementRoute: "Swap SUI → USDC via DeepBook",
    },
    {
      symbol: "USDC",
      network: "Sui",
      amount: roundMoney(totalUsd),
      usdRate: 1,
      settlementRoute: "Direct stable settlement on Sui",
    },
    {
      symbol: "DEEP",
      network: "Sui",
      amount: roundMoney(totalUsd / DEEP_USD_RATE),
      usdRate: DEEP_USD_RATE,
      settlementRoute: "Swap DEEP → USDC via DeepBook",
    },
  ];
}

function makeForecastSettlement(totalUsd: number): Settlement {
  const feeUsd = roundMoney(totalUsd * 0.004);

  return {
    status: "forecast",
    asset: cashflowPolicy.settlementAsset,
    grossUsd: totalUsd,
    feeUsd,
    netUsd: roundMoney(totalUsd - feeUsd),
    stableRate: 1,
    destination: demoMerchant.stableTreasury,
  };
}

function makeSettledSettlement(totalUsd: number, settledAt: string): Settlement {
  return {
    ...makeForecastSettlement(totalUsd),
    status: "settled",
    settledAt,
    settlementTx: "HqKEVm5rFNt3BwLXsCdP2UoJyAiZ8RgTnEaDbMpWfY6",
  };
}

function makePayment(
  invoiceId: string,
  token: TokenSymbol,
  amount: number,
  usdValue: number,
  receivedAt: string,
): Payment {
  return {
    id: `pay-${invoiceId}`,
    status: "confirmed",
    token,
    amount,
    usdValue,
    payerWallet: "0xd3a7f9e2b1c4a5e6f8d0c9b2a1e3f5d7c9b0a2e4",
    receivedAt,
    confirmations: 1,
    txDigest: "GZPMqaEb2dRvTkWtxrLi3A7QnEsJ9KFhCYuBpDwXoV4",
  };
}

export const demoInvoices: Invoice[] = [
  {
    id: "inv-1007",
    number: "PM-1007",
    merchantId: demoMerchant.id,
    customerName: "Atlas Trail Co.",
    customerEmail: "ap@atlastrail.example",
    customerWallet: "0xa1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0",
    title: "Wholesale gear replenishment",
    memo: "June reorder for retail launch kits.",
    status: "open",
    createdAt: "2026-06-08T09:15:00-05:00",
    dueAt: "2026-06-15T17:00:00-05:00",
    lineItems: [
      {
        id: "li-racks",
        label: "Trail rack bundles",
        quantity: 8,
        unitPriceUsd: 115,
      },
      {
        id: "li-straps",
        label: "Compression strap sets",
        quantity: 10,
        unitPriceUsd: 32,
      },
    ],
    subtotalUsd: 1240,
    taxUsd: 0,
    totalUsd: 1240,
    acceptedTokens: makeTokenQuotes(1240),
    preferredToken: "SUI",
    settlement: makeForecastSettlement(1240),
    policyActions: [
      "Quote token payment at checkout",
      "Settle gross value to USDC",
      "Keep funds available for merchant-defined cashflow rules",
    ],
  },
  {
    id: "inv-1006",
    number: "PM-1006",
    merchantId: demoMerchant.id,
    customerName: "Northstar Camps",
    customerEmail: "finance@northstar.example",
    customerWallet: "0xb2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1",
    title: "Camp equipment deposit",
    memo: "Deposit captured for July youth program delivery.",
    status: "settled",
    createdAt: "2026-06-06T10:30:00-05:00",
    dueAt: "2026-06-08T17:00:00-05:00",
    lineItems: [
      {
        id: "li-tents",
        label: "Group tent deposit",
        quantity: 4,
        unitPriceUsd: 215,
      },
    ],
    subtotalUsd: 860,
    taxUsd: 0,
    totalUsd: 860,
    acceptedTokens: makeTokenQuotes(860),
    preferredToken: "SUI",
    payment: makePayment("inv-1006", "SUI", 245.71, 860, "2026-06-08T11:04:00-05:00"),
    settlement: makeSettledSettlement(860, "2026-06-08T11:05:00-05:00"),
    policyActions: [
      "Converted SUI receipt to USDC via DeepBook",
      "Reserved 15% for taxes",
      "Released operating balance",
    ],
  },
  {
    id: "inv-1005",
    number: "PM-1005",
    merchantId: demoMerchant.id,
    customerName: "Riverline Outfitters",
    customerEmail: "ops@riverline.example",
    customerWallet: "0xc3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2",
    title: "Custom dry bag order",
    memo: "Net-new customer with stable settlement required.",
    status: "paid",
    createdAt: "2026-06-05T14:20:00-05:00",
    dueAt: "2026-06-10T17:00:00-05:00",
    lineItems: [
      {
        id: "li-bags",
        label: "Custom dry bags",
        quantity: 25,
        unitPriceUsd: 28,
      },
      {
        id: "li-design",
        label: "Print setup",
        quantity: 1,
        unitPriceUsd: 90,
      },
    ],
    subtotalUsd: 790,
    taxUsd: 0,
    totalUsd: 790,
    acceptedTokens: makeTokenQuotes(790),
    preferredToken: "USDC",
    payment: makePayment("inv-1005", "USDC", 790, 790, "2026-06-07T16:42:00-05:00"),
    settlement: makeForecastSettlement(790),
    policyActions: [
      "Stable payment confirmed",
      "Autopilot reserve check pending",
    ],
  },
];

export function getInvoiceById(invoiceId: string) {
  return demoInvoices.find((invoice) => invoice.id === invoiceId);
}

export function getPrimaryInvoice() {
  return demoInvoices[0];
}

export function getReceiptSnapshot(invoice: Invoice): ReceiptSnapshot {
  const quotedToken =
    invoice.acceptedTokens.find((quote) => quote.symbol === invoice.preferredToken) ??
    invoice.acceptedTokens[0];
  const payment =
    invoice.payment ??
    makePayment(
      invoice.id,
      quotedToken.symbol,
      quotedToken.amount,
      invoice.totalUsd,
      "2026-06-08T12:26:00-05:00",
    );
  const settlement =
    invoice.settlement.status === "settled"
      ? invoice.settlement
      : makeSettledSettlement(invoice.totalUsd, "2026-06-08T12:27:00-05:00");

  return {
    invoice,
    payment,
    settlement,
    policyActions:
      invoice.status === "open"
        ? [
            "Payment confirmed in demo mode",
            "Converted SUI to USDC via DeepBook",
            "Made funds available for merchant-defined cashflow rules",
          ]
        : invoice.policyActions,
  };
}
