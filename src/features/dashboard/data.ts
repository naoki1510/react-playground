import type { Stat, SaleRecord, OverviewBar } from "./types"

export const stats: Stat[] = [
  { title: "Total Revenue", value: "¥1,234,567", change: "+12.5%", trend: "up" },
  { title: "Active Users", value: "2,345", change: "+8.2%", trend: "up" },
  { title: "New Orders", value: "456", change: "-3.1%", trend: "down" },
  { title: "Conversion Rate", value: "3.2%", change: "+0.4%", trend: "up" },
]

export const recentSales: SaleRecord[] = [
  { name: "田中 太郎", email: "tanaka@example.com", amount: "¥42,000", avatarFallback: "田" },
  { name: "佐藤 花子", email: "sato@example.com", amount: "¥18,500", avatarFallback: "佐" },
  { name: "鈴木 一郎", email: "suzuki@example.com", amount: "¥97,800", avatarFallback: "鈴" },
  { name: "高橋 美咲", email: "takahashi@example.com", amount: "¥33,200", avatarFallback: "高" },
  { name: "伊藤 健太", email: "ito@example.com", amount: "¥61,400", avatarFallback: "伊" },
]

export const overviewBars: OverviewBar[] = [
  { month: "1月", value: 65 },
  { month: "2月", value: 72 },
  { month: "3月", value: 58 },
  { month: "4月", value: 80 },
  { month: "5月", value: 45 },
  { month: "6月", value: 90 },
  { month: "7月", value: 68 },
  { month: "8月", value: 55 },
  { month: "9月", value: 75 },
  { month: "10月", value: 82 },
  { month: "11月", value: 70 },
  { month: "12月", value: 100 },
]
