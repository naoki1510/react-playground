export type Trend = "up" | "down"

export interface Stat {
  title: string
  value: string
  change: string
  trend: Trend
}

export interface SaleRecord {
  name: string
  email: string
  amount: string
  avatarFallback: string
}

export interface OverviewBar {
  month: string
  /** 0–100 の相対値（100 が最大） */
  value: number
}
