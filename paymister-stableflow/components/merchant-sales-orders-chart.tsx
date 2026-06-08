"use client"

import * as React from "react"
import {
  Area,
  Bar,
  CartesianGrid,
  ComposedChart,
  Line,
  XAxis,
  YAxis,
} from "recharts"

import {
  getRangeStartDate,
  getSalesOrdersSeries,
  type DashboardTimeRange,
} from "@/lib/dashboard-analytics"
import { demoInvoices } from "@/lib/demo-data"
import { formatCompactCurrency, formatCurrency } from "@/lib/format"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

const chartConfig = {
  salesUsd: {
    label: "Sales",
    color: "var(--chart-1)",
  },
  orders: {
    label: "Orders",
    color: "var(--chart-2)",
  },
} satisfies ChartConfig

const rangeLabels: Record<DashboardTimeRange, string> = {
  "90d": "Last 90 days",
  "30d": "Last 30 days",
  "7d": "Last 7 days",
}

function parseDate(value: string) {
  return new Date(`${value}T00:00:00.000Z`)
}

function formatChartDate(value: string) {
  return parseDate(value).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  })
}

function formatOrders(value: number) {
  return `${value.toLocaleString()} ${value === 1 ? "order" : "orders"}`
}

export function MerchantSalesOrdersChart() {
  const [timeRange, setTimeRange] = React.useState<DashboardTimeRange>("30d")

  const chartData = React.useMemo(() => getSalesOrdersSeries(demoInvoices), [])
  const filteredData = React.useMemo(() => {
    const startDate = getRangeStartDate(timeRange)

    return chartData.filter((point) => parseDate(point.date) >= startDate)
  }, [chartData, timeRange])

  const totalSales = filteredData.reduce(
    (sum, point) => sum + point.salesUsd,
    0
  )
  const totalOrders = filteredData.reduce((sum, point) => sum + point.orders, 0)
  const hasOrders = filteredData.some((point) => point.orders > 0)

  const handleRangeChange = (value: string) => {
    if (value === "7d" || value === "30d" || value === "90d") {
      setTimeRange(value)
    }
  }

  return (
    <Card className="@container/card">
      <CardHeader className="gap-4">
        <div>
          <CardTitle>Sales and orders</CardTitle>
          <CardDescription>
            Confirmed revenue and paid order volume over time
          </CardDescription>
        </div>
        <CardAction>
          <ToggleGroup
            type="single"
            value={timeRange}
            onValueChange={handleRangeChange}
            variant="outline"
            size="sm"
            className="hidden @[720px]/card:flex"
            aria-label="Select chart range"
          >
            <ToggleGroupItem value="90d">90 days</ToggleGroupItem>
            <ToggleGroupItem value="30d">30 days</ToggleGroupItem>
            <ToggleGroupItem value="7d">7 days</ToggleGroupItem>
          </ToggleGroup>
          <Select value={timeRange} onValueChange={handleRangeChange}>
            <SelectTrigger
              className="flex w-36 @[720px]/card:hidden"
              size="sm"
              aria-label="Select chart range"
            >
              <SelectValue placeholder={rangeLabels[timeRange]} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="90d">Last 90 days</SelectItem>
              <SelectItem value="30d">Last 30 days</SelectItem>
              <SelectItem value="7d">Last 7 days</SelectItem>
            </SelectContent>
          </Select>
        </CardAction>
      </CardHeader>
      <CardContent className="space-y-6 px-2 pt-0 sm:px-6">
        <div className="grid grid-cols-2 gap-3 px-4 sm:max-w-md sm:px-0">
          <div>
            <p className="text-xs font-medium uppercase text-muted-foreground">
              Sales
            </p>
            <p className="mt-1 text-2xl font-semibold tabular-nums text-foreground">
              {formatCompactCurrency(totalSales)}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium uppercase text-muted-foreground">
              Orders
            </p>
            <p className="mt-1 text-2xl font-semibold tabular-nums text-foreground">
              {totalOrders.toLocaleString()}
            </p>
          </div>
        </div>

        {hasOrders ? (
          <ChartContainer
            config={chartConfig}
            className="aspect-auto h-[300px] w-full"
          >
            <ComposedChart
              data={filteredData}
              margin={{ left: 0, right: 8, top: 8, bottom: 0 }}
              accessibilityLayer
            >
              <defs>
                <linearGradient id="fillSales" x1="0" y1="0" x2="0" y2="1">
                  <stop
                    offset="5%"
                    stopColor="var(--color-salesUsd)"
                    stopOpacity={0.35}
                  />
                  <stop
                    offset="95%"
                    stopColor="var(--color-salesUsd)"
                    stopOpacity={0.03}
                  />
                </linearGradient>
              </defs>
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="date"
                tickLine={false}
                axisLine={false}
                tickMargin={10}
                minTickGap={28}
                tickFormatter={formatChartDate}
              />
              <YAxis
                yAxisId="sales"
                width={48}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => formatCompactCurrency(Number(value))}
              />
              <YAxis
                yAxisId="orders"
                orientation="right"
                width={30}
                tickLine={false}
                axisLine={false}
                allowDecimals={false}
                tickFormatter={(value) => Number(value).toLocaleString()}
              />
              <ChartTooltip
                cursor={false}
                content={
                  <ChartTooltipContent
                    indicator="dot"
                    labelFormatter={(value) => formatChartDate(String(value))}
                    formatter={(value, name) => {
                      const metric = String(name)
                      const displayValue =
                        metric === "salesUsd" && typeof value === "number"
                          ? formatCurrency(value)
                          : formatOrders(Number(value))

                      return (
                        <>
                          <div
                            className="h-2.5 w-2.5 shrink-0 rounded-[2px]"
                            style={{
                              background:
                                metric === "salesUsd"
                                  ? "var(--color-salesUsd)"
                                  : "var(--color-orders)",
                            }}
                          />
                          <div className="flex flex-1 items-center justify-between gap-6">
                            <span className="text-muted-foreground">
                              {metric === "salesUsd" ? "Sales" : "Orders"}
                            </span>
                            <span className="font-mono font-medium tabular-nums text-foreground">
                              {displayValue}
                            </span>
                          </div>
                        </>
                      )
                    }}
                  />
                }
              />
              <Area
                yAxisId="sales"
                dataKey="salesUsd"
                type="monotone"
                fill="url(#fillSales)"
                stroke="var(--color-salesUsd)"
                strokeWidth={2}
              />
              <Bar
                yAxisId="orders"
                dataKey="orders"
                fill="var(--color-orders)"
                opacity={0.22}
                radius={[4, 4, 0, 0]}
                barSize={18}
              />
              <Line
                yAxisId="orders"
                dataKey="orders"
                type="monotone"
                stroke="var(--color-orders)"
                strokeWidth={2}
                dot={false}
              />
            </ComposedChart>
          </ChartContainer>
        ) : (
          <div className="flex h-[300px] items-center justify-center rounded-lg border border-dashed border-border px-6 text-center">
            <div>
              <p className="font-medium text-foreground">No paid orders yet</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Paid invoices will appear here as sales and order trends.
              </p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
