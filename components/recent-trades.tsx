"use client"

import { useState, useEffect } from "react"
import { TrendingUp, TrendingDown } from "lucide-react"

interface Trade {
  id: string
  fromToken: string
  toToken: string
  fromAmount: string
  toAmount: string
  rate: number
  timestamp: number
  type: "buy" | "sell"
}

export function RecentTrades() {
  const [trades, setTrades] = useState<Trade[]>([])

  // Simulate live trades
  useEffect(() => {
    const generateTrade = (): Trade => {
      const isBuy = Math.random() > 0.5
      const amount = (Math.random() * 5000 + 100).toFixed(2)
      const rate = 0.98 + Math.random() * 0.04

      return {
        id: Math.random().toString(36).substring(7),
        fromToken: isBuy ? "USDC" : "TBILL",
        toToken: isBuy ? "TBILL" : "USDC",
        fromAmount: amount,
        toAmount: (Number.parseFloat(amount) * rate).toFixed(2),
        rate,
        timestamp: Date.now(),
        type: isBuy ? "buy" : "sell",
      }
    }

    // Initialize with some trades
    setTrades(Array.from({ length: 8 }, generateTrade))

    // Add new trade every 5-10 seconds
    const interval = setInterval(
      () => {
        setTrades((prev) => {
          const newTrades = [generateTrade(), ...prev]
          return newTrades.slice(0, 15)
        })
      },
      5000 + Math.random() * 5000,
    )

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="bg-white rounded-2xl shadow-2xl p-6 h-fit sticky top-8">
      <h2 className="text-xl font-bold text-foreground mb-4">Recent Trades</h2>

      <div className="space-y-3">
        {trades.map((trade) => (
          <div key={trade.id} className="p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className={`p-1.5 rounded-full ${trade.type === "buy" ? "bg-green-100" : "bg-red-100"}`}>
                  {trade.type === "buy" ? (
                    <TrendingUp className="w-4 h-4 text-green-600" />
                  ) : (
                    <TrendingDown className="w-4 h-4 text-red-600" />
                  )}
                </div>
                <span className="font-semibold text-sm text-foreground">
                  {trade.fromToken} → {trade.toToken}
                </span>
              </div>
              <span className="text-xs text-gray-500">{Math.floor((Date.now() - trade.timestamp) / 1000)}s ago</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">
                {Number.parseFloat(trade.fromAmount).toLocaleString()} {trade.fromToken}
              </span>
              <span className="font-medium text-foreground">
                {Number.parseFloat(trade.toAmount).toLocaleString()} {trade.toToken}
              </span>
            </div>
            <div className="mt-1 text-xs text-gray-500">Rate: {trade.rate.toFixed(4)}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
