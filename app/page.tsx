"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, CheckCircle, XCircle } from "lucide-react"

// Mock data for API status
const apiData = [
  {
    id: 1,
    name: "Api-Social",
    status: generateStatusData(31, 0.95), // 95% uptime
  },
  {
    id: 2,
    name: "Api-link",
    status: generateStatusData(31, 0.85), // 85% uptime with some issues
  },
  {
    id: 3,
    name: "Api-Data",
    status: generateStatusData(31, 0.98), // 98% uptime
  },
  {
    id: 4,
    name: "Api-Weather",
    status: generateStatusData(31, 0.99), // 99% uptime
  },
  {
    id: 5,
    name: "Api-Inventory",
    status: generateStatusData(31, 0.97), // 97% uptime
  },
]

function generateStatusData(days: number, uptime: number) {
  const data = []
  for (let i = 0; i < days; i++) {
    const random = Math.random()
    if (random > uptime) {
      data.push(random > uptime + 0.03 ? "error" : "warning")
    } else {
      data.push("online")
    }
  }
  return data
}

export default function HomePage() {
  const [currentMonth, setCurrentMonth] = useState("Jan 2025")

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-foreground">Home</h1>
      </div>

      {/* System Status Card */}
      <Card className="bg-card border-border">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg font-semibold text-card-foreground">System status</CardTitle>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm">
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <span className="text-sm text-muted-foreground min-w-[80px] text-center">{currentMonth}</span>
              <Button variant="ghost" size="sm">
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {apiData.map((api) => (
            <div key={api.id} className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-card-foreground">
                    {api.id}. {api.name}
                  </span>
                  <div className="flex items-center gap-1">
                    {api.status.filter((s) => s === "online").length / api.status.length > 0.9 ? (
                      <CheckCircle className="w-4 h-4 text-green-500" />
                    ) : (
                      <XCircle className="w-4 h-4 text-red-500" />
                    )}
                  </div>
                </div>
              </div>

              {/* Status Grid */}
              <div className="flex gap-1 flex-wrap">
                {api.status.map((status, index) => (
                  <div
                    key={index}
                    className={`w-6 h-6 rounded-sm ${
                      status === "online"
                        ? "bg-green-500"
                        : status === "warning"
                          ? "bg-yellow-500"
                          : status === "error"
                            ? "bg-red-500"
                            : "bg-gray-600"
                    }`}
                    title={`Day ${index + 1}: ${status}`}
                  />
                ))}
              </div>

              {/* Status line for issues */}
              {api.id === 2 && (
                <div className="flex gap-1 mt-2">
                  <div className="h-1 bg-red-500 flex-1 rounded" style={{ width: "60%" }} />
                  <div className="h-1 bg-transparent flex-1" style={{ width: "40%" }} />
                </div>
              )}
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
