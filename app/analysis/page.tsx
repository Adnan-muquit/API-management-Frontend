"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CircularProgress } from "@/components/circular-progress"
import { Area, AreaChart, ResponsiveContainer, XAxis, YAxis } from "recharts"

// Mock data for the sales overview chart
const salesData = [
  { month: "Jan", value1: 300, value2: 200 },
  { month: "Feb", value1: 350, value2: 250 },
  { month: "Mar", value1: 280, value2: 180 },
  { month: "Apr", value1: 400, value2: 300 },
  { month: "May", value1: 320, value2: 220 },
  { month: "Jun", value1: 450, value2: 350 },
  { month: "Jul", value1: 380, value2: 280 },
  { month: "Aug", value1: 420, value2: 320 },
  { month: "Sep", value1: 360, value2: 260 },
  { month: "Oct", value1: 480, value2: 380 },
  { month: "Nov", value1: 440, value2: 340 },
  { month: "Dec", value1: 500, value2: 400 },
]

export default function AnalysisPage() {
  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-foreground">Analysis</h1>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Uptime */}
        <Card className="bg-card border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Uptime (Last 7 Days)</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center space-y-2">
            <CircularProgress value={99.2} color="#10b981" size={100}>
              <div className="text-center">
                <div className="text-2xl font-bold text-card-foreground">99.2%</div>
              </div>
            </CircularProgress>
            <div className="text-xs text-muted-foreground text-center">
              <div>0%</div>
              <div>Last downtime: Apr 21, 11:45 PM</div>
              <div>100%</div>
            </div>
          </CardContent>
        </Card>

        {/* Average Response Time */}
        <Card className="bg-card border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Average Response Time</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center space-y-2">
            <CircularProgress value={75} color="#3b82f6" size={100}>
              <div className="text-center">
                <div className="text-2xl font-bold text-card-foreground">312 ms</div>
              </div>
            </CircularProgress>
            <div className="text-xs text-muted-foreground text-center">
              <div>on Apr 20</div>
            </div>
          </CardContent>
        </Card>

        {/* Request Volume */}
        <Card className="bg-card border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Request Volume</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center space-y-2">
            <CircularProgress value={85} color="#eab308" size={100}>
              <div className="text-center">
                <div className="text-2xl font-bold text-card-foreground">142k</div>
              </div>
            </CircularProgress>
            <div className="text-xs text-muted-foreground text-center">
              <div>Apr 20 - Apr 21</div>
            </div>
          </CardContent>
        </Card>

        {/* Error Rate */}
        <Card className="bg-card border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Average Response Time</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center space-y-2">
            <div className="relative">
              <div className="text-4xl font-bold text-card-foreground">2.3%</div>
              <div className="absolute -bottom-2 -right-2">
                <div className="w-8 h-8 bg-red-500 rounded-full transform rotate-45"></div>
              </div>
            </div>
            <div className="text-xs text-muted-foreground text-center">
              <div>Most common error:</div>
              <div>404</div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Sales Overview Chart */}
      <Card className="bg-card border-border">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-lg font-semibold text-card-foreground">Sales overview</CardTitle>
              <p className="text-sm text-green-500">(+5) more in 2021</p>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={salesData}>
                <defs>
                  <linearGradient id="colorValue1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorValue2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#6b7280", fontSize: 12 }} />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#6b7280", fontSize: 12 }}
                  domain={[0, 600]}
                  ticks={[0, 100, 200, 300, 400, 500]}
                />
                <Area
                  type="monotone"
                  dataKey="value1"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorValue1)"
                />
                <Area
                  type="monotone"
                  dataKey="value2"
                  stroke="#10b981"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorValue2)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
