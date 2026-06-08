import type { Invoice } from "@/lib/types"

export type DashboardTimeRange = "7d" | "30d" | "90d"

export interface SalesOrdersPoint {
  date: string
  salesUsd: number
  orders: number
}

const referenceDate = "2026-06-08"

function toDateKey(value: string) {
  return value.slice(0, 10)
}

function addDays(value: Date, days: number) {
  const date = new Date(value)
  date.setDate(date.getDate() + days)
  return date
}

function formatDateKey(value: Date) {
  return value.toISOString().slice(0, 10)
}

function seededSalesForDay(index: number) {
  if (index % 11 === 0) return 0
  if (index % 7 === 0) return 1840
  if (index % 5 === 0) return 1260
  if (index % 3 === 0) return 960
  return 520
}

function seededOrdersForDay(index: number, salesUsd: number) {
  if (salesUsd === 0) return 0
  if (index % 7 === 0) return 3
  if (index % 4 === 0) return 2
  return 1
}

function createSeededSeries(days: number) {
  const endDate = new Date(`${referenceDate}T00:00:00.000Z`)
  const startDate = addDays(endDate, -days + 1)

  return Array.from({ length: days }, (_, index) => {
    const date = addDays(startDate, index)
    const salesUsd = seededSalesForDay(index)

    return {
      date: formatDateKey(date),
      salesUsd,
      orders: seededOrdersForDay(index, salesUsd),
    }
  })
}

export function getSalesOrdersSeries(invoices: Invoice[], days = 90) {
  const points = new Map<string, SalesOrdersPoint>()

  for (const point of createSeededSeries(days)) {
    points.set(point.date, point)
  }

  for (const invoice of invoices) {
    if (invoice.status !== "paid" && invoice.status !== "settled") {
      continue
    }

    const activityAt =
      invoice.payment?.receivedAt ?? invoice.settlement.settledAt ?? invoice.createdAt
    const date = toDateKey(activityAt)
    const point = points.get(date) ?? { date, salesUsd: 0, orders: 0 }

    points.set(date, {
      date,
      salesUsd: point.salesUsd + invoice.totalUsd,
      orders: point.orders + 1,
    })
  }

  return Array.from(points.values()).sort((a, b) =>
    a.date.localeCompare(b.date)
  )
}

export function getRangeStartDate(timeRange: DashboardTimeRange) {
  const daysByRange: Record<DashboardTimeRange, number> = {
    "7d": 7,
    "30d": 30,
    "90d": 90,
  }
  const endDate = new Date(`${referenceDate}T00:00:00.000Z`)

  return addDays(endDate, -daysByRange[timeRange] + 1)
}
