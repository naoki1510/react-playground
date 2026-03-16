import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { recentSales } from "../data"

export function RecentSales() {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Recent Sales</CardTitle>
        <CardDescription>今月の新規注文 265 件</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recentSales.map((sale) => (
            <div key={sale.email} className="flex items-center gap-3">
              <Avatar className="h-9 w-9">
                <AvatarFallback>{sale.avatarFallback}</AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium leading-none truncate">{sale.name}</p>
                <p className="mt-1 text-xs text-muted-foreground truncate">{sale.email}</p>
              </div>
              <span className="text-sm font-medium">{sale.amount}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
