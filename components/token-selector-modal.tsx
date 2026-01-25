"use client"

import { useState } from "react"
import { Search, X } from "lucide-react"
import { ImageWithFallback } from "./image-with-fallback"

export interface Token {
  symbol: string
  name: string
  logo: string
  balance: string
  price: number
}

interface TokenSelectorModalProps {
  isOpen: boolean
  onClose: () => void
  onSelectToken: (token: Token) => void
  selectedToken: Token
  tokens: Token[]
}

export function TokenSelectorModal({ isOpen, onClose, onSelectToken, selectedToken, tokens }: TokenSelectorModalProps) {
  const [searchQuery, setSearchQuery] = useState("")

  if (!isOpen) return null

  const filteredTokens = tokens.filter(
    (token) =>
      token.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
      token.name.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[600px] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Select a token</h3>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-lg transition-colors">
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Search */}
        <div className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search name or paste address"
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl outline-none focus:border-blue-500 transition-colors"
            />
          </div>
        </div>

        {/* Token List */}
        <div className="flex-1 overflow-y-auto px-2">
          {filteredTokens.map((token) => (
            <button
              key={token.symbol}
              onClick={() => {
                onSelectToken(token)
                onClose()
              }}
              className={`w-full flex items-center justify-between p-3 hover:bg-gray-50 rounded-xl transition-colors ${
                selectedToken.symbol === token.symbol ? "bg-blue-50" : ""
              }`}
            >
              <div className="flex items-center gap-3">
                <ImageWithFallback
                  src={token.logo || "/placeholder.svg"}
                  alt={token.symbol}
                  className="w-9 h-9 rounded-full"
                />
                <div className="text-left">
                  <div className="font-semibold text-gray-900">{token.symbol}</div>
                  <div className="text-sm text-gray-500">{token.name}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-medium text-gray-900">{token.balance}</div>
                <div className="text-sm text-gray-500">
                  ${(Number.parseFloat(token.balance) * token.price).toFixed(2)}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
