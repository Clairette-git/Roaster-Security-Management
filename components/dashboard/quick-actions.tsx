import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Calendar, MapPin, BarChart3, Plus } from "lucide-react"

export function QuickActions() {
  const actions = [
    {
      title: "Add Employee",
      description: "Register new security personnel",
      href: "/employees",
      icon: Users,
      color: "bg-blue-600 text-white hover:bg-blue-700",
    },
    {
      title: "Create Shift",
      description: "Schedule new security shifts",
      href: "/shifts",
      icon: Calendar,
      color: "bg-cyan-600 text-white hover:bg-cyan-700",
    },
    {
      title: "Add Site",
      description: "Register new security location",
      href: "/sites",
      icon: MapPin,
      color: "bg-teal-600 text-white hover:bg-teal-700",
    },
    {
      title: "Make Assignment",
      description: "Assign guards to shifts",
      href: "/assignments",
      icon: BarChart3,
      color: "bg-blue-600 text-white hover:bg-blue-700",
    },
  ]

  return (
<Card className="bg-gradient-to-r  text-white shadow-lg border-1">
  <CardHeader>
    <CardTitle className="flex items-center gap-2 text-black">
      <Plus className="h-5 w-5" />
      Quick Actions
    </CardTitle>
  </CardHeader>
  <CardContent>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {actions.map((action, index) => (
        <Link key={index} href={action.href}>
          <Button
            className={`w-full h-20 flex flex-col items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-all duration-200 ${action.color}`}
          >
            <action.icon className="h-5 w-5" />
            <div className="text-center">
              <div className="font-medium text-sm">{action.title}</div>
              <div className="text-xs opacity-90">{action.description}</div>
            </div>
          </Button>
        </Link>
      ))}
    </div>
  </CardContent>
</Card>

  )
}
