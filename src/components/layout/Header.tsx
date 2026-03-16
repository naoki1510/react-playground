import { Link } from "@tanstack/react-router"
import { LayoutDashboard } from "lucide-react"
import { Separator } from "@/components/ui/separator"

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-14 items-center px-4">
        <div className="flex items-center gap-2 font-semibold text-foreground">
          <LayoutDashboard className="h-5 w-5" />
          <span>MyApp</span>
        </div>
        <Separator orientation="vertical" className="mx-4 h-5" />
        <nav className="flex items-center gap-4 text-sm">
          <Link
            to="/"
            className="text-muted-foreground transition-colors hover:text-foreground [&.active]:text-foreground [&.active]:font-medium"
          >
            Dashboard
          </Link>
          <Link
            to="/about"
            className="text-muted-foreground transition-colors hover:text-foreground [&.active]:text-foreground [&.active]:font-medium"
          >
            About
          </Link>
        </nav>
      </div>
    </header>
  )
}
