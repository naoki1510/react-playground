import { ArrowUpRight, ArrowDownRight } from "lucide-react"
import { Card, CardHeader, CardTitle, CardContent, CardAction } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Stat } from "../types"

interface StatsCardProps {
  stat: Stat
  icon: React.ComponentType<{ className?: string }>
}

export function StatsCard({ stat, icon: Icon }: StatsCardProps) {
  const isUp = stat.trend === "up"

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {stat.title}
        </CardTitle>
        <CardAction>
          <div className="text-muted-foreground">
            <Icon className="h-4 w-4" />
          </div>
        </CardAction>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{stat.value}</div>
        <div className="mt-1 flex items-center gap-1">
          <Badge
            variant={isUp ? "default" : "destructive"}
            className="flex items-center gap-0.5 px-1.5 py-0.5 text-xs"
          >
            {isUp ? (
              <ArrowUpRight className="h-3 w-3" />
            ) : (
              <ArrowDownRight className="h-3 w-3" />
            )}
            {stat.change}
          </Badge>
          <span className="text-xs text-muted-foreground">先月比</span>
        </div>
      </CardContent>
    </Card>
  )
}
