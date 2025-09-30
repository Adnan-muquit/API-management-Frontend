"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar, Clock } from "lucide-react"

// Mock trace log data
const traceLogs = {
  today: [
    {
      id: "a1b2c3d4-1234-5678-9abc-def000000001",
      method: "GET",
      endpoint: "/api/",
      timestamp: "Entered userController >",
      details: [
        "Using DB to fetch user with id:",
        "101",
        "=> Sending response with user",
        "data: {id: 101, name: 'John'}",
        "(67ms)",
      ],
    },
    {
      id: "a1b2c3d4-1234-5678-9abc-def000000002",
      method: "GET",
      endpoint: "/api/",
      timestamp: "Entered userController >",
      details: [
        "Using DB to fetch user with id:",
        "101",
        "=> Sending response with user",
        "data: {id: 101, name: 'John'}",
        "(67ms)",
      ],
    },
  ],
  yesterday: [
    {
      id: "a1b2c3d4-1234-5678-9abc-def000000003",
      method: "GET",
      endpoint: "/api/",
      timestamp: "Entered userController >",
      details: [
        "Using DB to fetch user with id:",
        "101",
        "=> Sending response with user",
        "data: {id: 101, name: 'John'}",
        "(147ms)",
      ],
    },
    {
      id: "a1b2c3d4-1234-5678-9abc-def000000004",
      method: "GET",
      endpoint: "/api/",
      timestamp: "Entered userController >",
      details: [
        "Using DB to fetch user with id:",
        "101",
        "=> Sending response with user",
        "data: {id: 101, name: 'John'}",
        "(147ms)",
      ],
    },
  ],
}

function LogEntry({ log }: { log: any }) {
  return (
    <div className="space-y-2 p-4 border-l-2 border-primary/20 bg-card/50 rounded-r-lg">
      <div className="flex items-center gap-2 text-sm">
        <span className="text-muted-foreground font-mono">{log.id}</span>
        <span className="text-green-400 font-semibold">{log.method}</span>
        <span className="text-card-foreground">{log.endpoint}</span>
      </div>
      <div className="text-sm text-card-foreground">
        <span className="text-blue-400">{"=> "}</span>
        {log.timestamp}
      </div>
      <div className="space-y-1 ml-4">
        {log.details.map((detail: string, index: number) => (
          <div key={index} className="text-sm font-mono">
            {detail.includes("data:") ? (
              <span className="text-green-400">{detail}</span>
            ) : detail.includes("ms") ? (
              <span className="text-yellow-400">{detail}</span>
            ) : detail.includes("=>") ? (
              <span className="text-blue-400">{detail}</span>
            ) : (
              <span className="text-muted-foreground">{detail}</span>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default function TracerPage() {
  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-foreground">API Trace Logs</h1>
      </div>

      {/* Today's Logs */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg font-semibold text-card-foreground">
            <Calendar className="w-5 h-5" />
            Today
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {traceLogs.today.map((log) => (
            <LogEntry key={log.id} log={log} />
          ))}
        </CardContent>
      </Card>

      {/* Yesterday's Logs */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg font-semibold text-card-foreground">
            <Clock className="w-5 h-5" />
            Yesterday
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {traceLogs.yesterday.map((log) => (
            <LogEntry key={log.id} log={log} />
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
