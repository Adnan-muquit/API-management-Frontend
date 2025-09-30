"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"

export function ApiControls() {
  const [controls, setControls] = useState({
    api: true,
    tracer: false,
    limit: false,
    scheduleOnOff: false,
    startTime: "09:00",
    endTime: "17:00",
  })

  const handleControlChange = (key: string, value: boolean | string) => {
    setControls((prev) => ({ ...prev, [key]: value }))
  }

  return (
    <Card className="w-80 bg-card border-border">
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-card-foreground">Controls</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* API Toggle */}
        <div className="flex items-center justify-between">
          <Label htmlFor="api-toggle" className="text-sm font-medium text-card-foreground">
            API
          </Label>
          <Switch
            id="api-toggle"
            checked={controls.api}
            onCheckedChange={(checked) => handleControlChange("api", checked)}
          />
        </div>

        {/* Tracer Toggle */}
        <div className="flex items-center justify-between">
          <Label htmlFor="tracer-toggle" className="text-sm font-medium text-card-foreground">
            Tracer
          </Label>
          <Switch
            id="tracer-toggle"
            checked={controls.tracer}
            onCheckedChange={(checked) => handleControlChange("tracer", checked)}
          />
        </div>

        {/* Limit Toggle */}
        <div className="flex items-center justify-between">
          <Label htmlFor="limit-toggle" className="text-sm font-medium text-card-foreground">
            Limit
          </Label>
          <Switch
            id="limit-toggle"
            checked={controls.limit}
            onCheckedChange={(checked) => handleControlChange("limit", checked)}
          />
        </div>

        {/* Schedule On/Off Toggle */}
        <div className="flex items-center justify-between">
          <Label htmlFor="schedule-toggle" className="text-sm font-medium text-card-foreground">
            Schedule On/Off
          </Label>
          <Switch
            id="schedule-toggle"
            checked={controls.scheduleOnOff}
            onCheckedChange={(checked) => handleControlChange("scheduleOnOff", checked)}
          />
        </div>

        {/* Time Inputs */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Label htmlFor="start-time" className="text-sm font-medium text-card-foreground min-w-[70px]">
              Start Time
            </Label>
            <Input
              id="start-time"
              type="time"
              value={controls.startTime}
              onChange={(e) => handleControlChange("startTime", e.target.value)}
              className="flex-1"
            />
          </div>
          <div className="flex items-center gap-2">
            <Label htmlFor="end-time" className="text-sm font-medium text-card-foreground min-w-[70px]">
              End Time
            </Label>
            <Input
              id="end-time"
              type="time"
              value={controls.endTime}
              onChange={(e) => handleControlChange("endTime", e.target.value)}
              className="flex-1"
            />
          </div>
        </div>

        {/* Save Button */}
        <Button className="w-full mt-4">Save</Button>
      </CardContent>
    </Card>
  )
}
