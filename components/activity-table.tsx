"use client"

import { useState, useEffect } from "react"
import { ArrowUpRight, ArrowDownLeft, Download, Search } from "lucide-react"

interface Transaction {
  id: string
  type: "swap" | "add_liquidity" | "remove_liquidity"
  status: "completed" | "pending" | "failed"
  fromToken: string
  toToken: string
  fromAmount: string
  toAmount: string
  rate: number
  fee: string
  timestamp: number
  hash: string
}

export function ActivityTable() {
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [filter, setFilter] = useState<string>("all")
  const [searchQuery, setSearchQuery] = useState("")

  useEffect(() => {
    // Generate mock transactions
    const generateTransaction = (): Transaction => {
      const types: Transaction["type"][] = ["swap", "add_liquidity", "remove_liquidity"]
      const statuses: Transaction["status"][] = ["completed", "pending", "failed"]
      const isBuy = Math.random() > 0.5

      return {
        id: Math.random().toString(36).substring(7),
        type: types[Math.floor(Math.random() * types.length)],
        status: statuses[Math.floor(Math.random() * 10) > 1 ? 0 : Math.floor(Math.random() * 3)],
        fromToken: isBuy ? "USDC" : "TBILL",
        toToken: isBuy ? "TBILL" : "USDC",
        fromAmount: (Math.random() * 5000 + 100).toFixed(2),
        toAmount: (Math.random() * 5000 + 100).toFixed(2),
        rate: 0.98 + Math.random() * 0.04,
        fee: (Math.random() * 10 + 0.5).toFixed(2),
        timestamp: Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000,
        hash: "0x" + Math.random().toString(36).substring(2, 18),
      }
    }

    setTransactions(Array.from({ length: 25 }, generateTransaction).sort((a, b) => b.timestamp - a.timestamp))
  }, [])

  const filteredTransactions = transactions.filter((tx) => {
    if (filter !== "all" && tx.type !== filter) return false
    if (searchQuery && !tx.hash.toLowerCase().includes(searchQuery.toLowerCase())) return false
    return true
  })

  const handleExport = () => {
    const csv = [
      ["Date", "Type", "From", "To", "Rate", "Fee", "Status", "Hash"].join(","),
      ...filteredTransactions.map((tx) =>
        [
          new Date(tx.timestamp).toISOString(),
          tx.type,
          `${tx.fromAmount} ${tx.fromToken}`,
          `${tx.toAmount} ${tx.toToken}`,
          tx.rate.toFixed(4),
          `$${tx.fee}`,
          tx.status,
          tx.hash,
        ].join(","),
      ),
    ].join("\n")

    const blob = new Blob([csv], { type: "text/csv" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `octarine-activity-${Date.now()}.csv`
    a.click()
  }

  return (
    <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
      {/* Table Header */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <h2 className="text-xl font-bold text-foreground">Transaction History</h2>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
            {/* Search */}
            <div className="relative flex-1 sm:flex-initial">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search by hash..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full sm:w-64 pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-primary"
              />
            </div>

            {/* Filter */}
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 focus:outline-none focus:border-primary cursor-pointer"
            >
              <option value="all">All Types</option>
              <option value="swap">Swaps</option>
              <option value="add_liquidity">Add Liquidity</option>
              <option value="remove_liquidity">Remove Liquidity</option>
            </select>

            {/* Export */}
            <button
              onClick={handleExport}
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary to-blue-600 text-white rounded-lg font-medium hover:from-blue-400 hover:to-blue-500 transition-all shadow-[0_0_20px_rgba(41,115,255,0.3)]"
            >
              <Download className="w-4 h-4" />
              <span>Export</span>
            </button>
          </div>
        </div>
      </div>

      {/* Table Content */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Date</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Type</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">From</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">To</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Rate</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Fee</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                Action
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {filteredTransactions.map((tx) => (
              <tr key={tx.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-foreground">{new Date(tx.timestamp).toLocaleDateString()}</div>
                  <div className="text-xs text-gray-500">{new Date(tx.timestamp).toLocaleTimeString()}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 bg-blue-50 rounded">
                      {tx.type === "swap" ? (
                        <ArrowUpRight className="w-4 h-4 text-primary" />
                      ) : (
                        <ArrowDownLeft className="w-4 h-4 text-primary" />
                      )}
                    </div>
                    <span className="text-sm font-medium text-foreground capitalize">{tx.type.replace("_", " ")}</span>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-foreground">
                    {Number.parseFloat(tx.fromAmount).toLocaleString()} {tx.fromToken}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-foreground">
                    {Number.parseFloat(tx.toAmount).toLocaleString()} {tx.toToken}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-600">{tx.rate.toFixed(4)}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-600">${tx.fee}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      tx.status === "completed"
                        ? "bg-green-100 text-green-800"
                        : tx.status === "pending"
                          ? "bg-yellow-100 text-yellow-800"
                          : "bg-red-100 text-red-800"
                    }`}
                  >
                    {tx.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <button className="text-sm text-primary hover:text-blue-700 font-medium">View</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between">
        <div className="text-sm text-gray-600">
          Showing {filteredTransactions.length} of {transactions.length} transactions
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
            Previous
          </button>
          <button className="px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
            Next
          </button>
        </div>
      </div>
    </div>
  )
}
