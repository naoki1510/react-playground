import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { overviewBars } from "../data"

export function Overview() {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Overview</CardTitle>
        <CardDescription>月別売上推移</CardDescription>
      </CardHeader>
      <CardContent>
        <div
          className="flex h-48 items-end gap-1"
          role="img"
          aria-label="月別売上推移の棒グラフ"
        >
          {overviewBars.map((bar) => (
            <div key={bar.month} className="flex flex-1 flex-col items-center gap-1">
              <div
                className="w-full rounded-sm bg-primary"
                style={{ height: `${bar.value}%` }}
              />
              <span className="text-[10px] text-muted-foreground">{bar.month}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
