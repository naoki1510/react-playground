import { createFileRoute } from "@tanstack/react-router"
import { DollarSign, Users, ShoppingCart, TrendingUp } from "lucide-react"
import type { LucideIcon } from "lucide-react"
import { StatsCard } from "@/features/dashboard/components/StatsCard"
import { Overview } from "@/features/dashboard/components/Overview"
import { RecentSales } from "@/features/dashboard/components/RecentSales"
import { stats } from "@/features/dashboard/data"

export const Route = createFileRoute("/")({
  component: Index,
})

const statIconMap: Record<string, LucideIcon> = {
  "Total Revenue": DollarSign,
  "Active Users": Users,
  "New Orders": ShoppingCart,
  "Conversion Rate": TrendingUp,
}

function Index() {
  return (
    <div className="space-y-6">
      {/* ページタイトル */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">ビジネスの概要を確認できます。</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = statIconMap[stat.title] ?? TrendingUp
          return <StatsCard key={stat.title} stat={stat} icon={Icon} />
        })}
      </div>

      {/* メインコンテンツ */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Overview />
        </div>
        <div>
          <RecentSales />
        </div>
      </div>
    </div>
  )
}
