"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MoreHorizontal } from "lucide-react"
import { ApiControls } from "@/components/api-controls"

// Mock API data
const apiList = [
  { name: "/api/Social", startDate: "2024-01-01" },
  { name: "/api/Link", startDate: "2024-02-15" },
  { name: "/api/Data", startDate: "2024-03-01" },
  { name: "/api/Weather", startDate: "2024-01-20" },
  { name: "/api/Inventory", startDate: "2024-04-01" },
]

export default function ConfigurationPage() {
  const [showControls, setShowControls] = useState(false)

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-foreground">API List</h1>
      </div>

      <div className="flex gap-6">
        {/* API List Table */}
        <div className="flex-1">
          <Card className="bg-card border-border">
            <CardHeader>
              <div className="grid grid-cols-2 gap-4 p-4 bg-primary/10 rounded-t-lg">
                <div className="font-semibold text-card-foreground">API Name</div>
                <div className="font-semibold text-card-foreground">Start Date</div>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-border">
                {apiList.map((api, index) => (
                  <div key={index} className="grid grid-cols-2 gap-4 p-4 hover:bg-accent/50 transition-colors">
                    <div className="text-card-foreground font-mono text-sm">{api.name}</div>
                    <div className="flex items-center justify-between">
                      <span className="text-card-foreground text-sm">{api.startDate}</span>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setShowControls(!showControls)}
                        className="h-8 w-8 p-0"
                      >
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Controls Panel */}
        {showControls && (
          <div className="flex-shrink-0">
            <ApiControls />
          </div>
        )}
      </div>
    </div>
  )
}
