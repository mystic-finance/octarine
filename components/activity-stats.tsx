"use client"

import { TrendingUp, Activity, DollarSign, Clock } from "lucide-react"

export function ActivityStats() {
  const stats = [
    {
      label: "Total Volume",
      value: "$1,234,567",
      change: "+12.5%",
      icon: DollarSign,
      trend: "up",
    },
    {
      label: "Total Trades",
      value: "2,847",
      change: "+8.2%",
      icon: Activity,
      trend: "up",
    },
    {
      label: "Avg Trade Size",
      value: "$433.67",
      change: "+4.1%",
      icon: TrendingUp,
      trend: "up",
    },
    {
      label: "Last Trade",
      value: "2m ago",
      change: "",
      icon: Clock,
      trend: "neutral",
    },
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <div key={stat.label} className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-600">{stat.label}</span>
            <div className="p-2 bg-blue-50 rounded-lg">
              <stat.icon className="w-5 h-5 text-primary" />
            </div>
          </div>
          <div className="flex items-end justify-between">
            <span className="text-2xl font-bold text-foreground">{stat.value}</span>
            {stat.change && (
              <span className={`text-sm font-medium ${stat.trend === "up" ? "text-green-600" : "text-red-600"}`}>
                {stat.change}
              </span>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}
