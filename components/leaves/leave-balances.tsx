"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import useSWR from "swr"

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export function LeaveBalances() {
  const { data: balances } = useSWR("/api/leave-balances", fetcher, {
    refreshInterval: 60000,
  })

  return (
    <Card>
      <CardHeader>
        <CardTitle>Leave Balances Overview</CardTitle>
        <CardDescription>Current year leave allocation and usage</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {balances?.map((balance: any) => {
            const annualUsedPercent = (balance.annual_leave_used / balance.annual_leave_total) * 100
            const sickUsedPercent = (balance.sick_leave_used / balance.sick_leave_total) * 100

            return (
              <Card key={balance.id}>
                <CardContent className="pt-6">
                  <h3 className="font-semibold mb-4">{balance.employee_name}</h3>

                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-muted-foreground">Annual Leave</span>
                        <span className="font-medium">
                          {balance.annual_leave_used} / {balance.annual_leave_total} days
                        </span>
                      </div>
                      <Progress value={annualUsedPercent} className="h-2" />
                    </div>

                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-muted-foreground">Sick Leave</span>
                        <span className="font-medium">
                          {balance.sick_leave_used} / {balance.sick_leave_total} days
                        </span>
                      </div>
                      <Progress value={sickUsedPercent} className="h-2" />
                    </div>

                    <div className="pt-2 border-t border-border">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Remaining</span>
                        <span className="font-semibold text-green-600">
                          {balance.annual_leave_total -
                            balance.annual_leave_used +
                            balance.sick_leave_total -
                            balance.sick_leave_used}{" "}
                          days
                        </span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
