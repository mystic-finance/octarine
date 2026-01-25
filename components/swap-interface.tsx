"use client"

import { useState, useEffect } from "react"
import { ArrowDown, Settings, ChevronDown, Info, AlertCircle } from "lucide-react"
import { TokenSelectorModal, type Token } from "./token-selector-modal"
import { SettingsModal } from "./settings-modal"
import { TransactionModal } from "./transaction-modal"

const TOKENS: Token[] = [
  {
    symbol: "USDC",
    name: "USD Coin",
    logo: "https://cryptologos.cc/logos/usd-coin-usdc-logo.png",
    balance: "1000.00",
    price: 1.0,
  },
  {
    symbol: "TBILL",
    name: "Treasury Bill",
    logo: "/tbill-logo.png",
    balance: "500.00",
    price: 1.02,
  },
  {
    symbol: "ETH",
    name: "Ethereum",
    logo: "https://cryptologos.cc/logos/ethereum-eth-logo.png",
    balance: "2.5",
    price: 2500.0,
  },
  {
    symbol: "USDT",
    name: "Tether",
    logo: "https://cryptologos.cc/logos/tether-usdt-logo.png",
    balance: "750.00",
    price: 1.0,
  },
]

export function SwapInterface() {
  const [fromToken, setFromToken] = useState<Token>(TOKENS[0])
  const [toToken, setToToken] = useState<Token>(TOKENS[1])
  const [fromAmount, setFromAmount] = useState("")
  const [toAmount, setToAmount] = useState("")
  const [isFromModalOpen, setIsFromModalOpen] = useState(false)
  const [isToModalOpen, setIsToModalOpen] = useState(false)
  const [isSettingsOpen, setIsSettingsOpen] = useState(false)
  const [showDetails, setShowDetails] = useState(true)
  const [slippage, setSlippage] = useState(0.5)
  const [isLoadingQuote, setIsLoadingQuote] = useState(false)
  const [txStatus, setTxStatus] = useState<"idle" | "pending" | "success" | "error">("idle")
  const [txHash, setTxHash] = useState<string>()

  const exchangeRate = toToken.price / fromToken.price
  const priceImpact = Number.parseFloat(fromAmount) > 1000 ? 0.3 : 0.1

  useEffect(() => {
    if (fromAmount && !Number.isNaN(Number.parseFloat(fromAmount))) {
      setIsLoadingQuote(true)
      const timer = setTimeout(() => {
        const amount = Number.parseFloat(fromAmount) * exchangeRate
        setToAmount(amount.toFixed(6))
        setIsLoadingQuote(false)
      }, 300)
      return () => clearTimeout(timer)
    } else {
      setToAmount("")
    }
  }, [fromAmount, exchangeRate])

  const handleSwapTokens = () => {
    setFromToken(toToken)
    setToToken(fromToken)
    setFromAmount(toAmount)
    setToAmount(fromAmount)
  }

  const setPercentage = (percent: number) => {
    const balance = Number.parseFloat(fromToken.balance) || 0
    const amount = (balance * percent) / 100
    setFromAmount(amount.toString())
  }

  const fromValue = Number.parseFloat(fromAmount) * fromToken.price
  const toValue = Number.parseFloat(toAmount) * toToken.price
  const minimumReceived = Number.parseFloat(toAmount) * (1 - slippage / 100)
  const networkFee = 0.5

  const insufficientBalance = Number.parseFloat(fromAmount) > Number.parseFloat(fromToken.balance)
  const isValidAmount = fromAmount && Number.parseFloat(fromAmount) > 0

  const handleSwap = async () => {
    setTxStatus("pending")
    setTimeout(() => {
      const success = Math.random() > 0.1
      if (success) {
        setTxStatus("success")
        setTxHash(`0x${Math.random().toString(16).slice(2, 66)}`)
        const newFromBalance = Number.parseFloat(fromToken.balance) - Number.parseFloat(fromAmount)
        const newToBalance = Number.parseFloat(toToken.balance) + Number.parseFloat(toAmount)
        fromToken.balance = newFromBalance.toFixed(2)
        toToken.balance = newToBalance.toFixed(2)
        setFromAmount("")
        setToAmount("")
      } else {
        setTxStatus("error")
      }
    }, 2000)
  }

  const closeTransactionModal = () => {
    setTxStatus("idle")
    setTxHash(undefined)
  }

  return (
    <>
      <div className="w-full max-w-lg mx-auto">
        <div className="bg-white rounded-3xl shadow-lg border border-gray-100 p-4">
          {/* Header */}
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-lg font-semibold text-gray-900">Swap</h2>
            <button
              onClick={() => setIsSettingsOpen(true)}
              className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
              aria-label="Settings"
            >
              <Settings className="w-5 h-5 text-gray-500" />
            </button>
          </div>

          {/* From Token Input */}
          <div className="bg-gray-50 rounded-2xl p-4 mb-1">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-gray-500">Sell</span>
              <div className="flex items-center gap-1 text-sm">
                <span className="text-gray-500">Balance:</span>
                <button onClick={() => setPercentage(100)} className="text-gray-700 hover:text-gray-900 font-medium">
                  {fromToken.balance}
                </button>
              </div>
            </div>

            <div className="flex items-start gap-3">
              {/* Token Selector */}
              <button
                onClick={() => setIsFromModalOpen(true)}
                className="flex items-center gap-2 bg-white hover:bg-gray-50 rounded-xl px-3 py-2 transition-colors border border-gray-200"
              >
                <div className="w-6 h-6 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full" />
                <span className="font-semibold text-gray-900">{fromToken.symbol}</span>
                <ChevronDown className="w-4 h-4 text-gray-400" />
              </button>

              {/* Amount Input */}
              <div className="flex-1 text-right">
                <input
                  type="text"
                  inputMode="decimal"
                  value={fromAmount}
                  onChange={(e) => {
                    const value = e.target.value
                    if (value === "" || /^\d*\.?\d*$/.test(value)) {
                      setFromAmount(value)
                    }
                  }}
                  placeholder="0.0"
                  className={`w-full text-right text-3xl font-normal bg-transparent outline-none placeholder:text-gray-300 ${
                    insufficientBalance ? "text-red-500" : "text-gray-900"
                  }`}
                />
                {fromValue > 0 && <div className="text-sm text-gray-500 mt-1">${fromValue.toFixed(2)}</div>}
              </div>
            </div>

            {/* Quick percentage buttons */}
            <div className="flex gap-2 mt-3">
              <button
                onClick={() => setPercentage(25)}
                className="flex-1 py-1.5 text-xs font-medium text-gray-600 hover:text-gray-900 hover:bg-white rounded-lg transition-colors"
              >
                25%
              </button>
              <button
                onClick={() => setPercentage(50)}
                className="flex-1 py-1.5 text-xs font-medium text-gray-600 hover:text-gray-900 hover:bg-white rounded-lg transition-colors"
              >
                50%
              </button>
              <button
                onClick={() => setPercentage(100)}
                className="flex-1 py-1.5 text-xs font-medium text-gray-600 hover:text-gray-900 hover:bg-white rounded-lg transition-colors"
              >
                MAX
              </button>
            </div>
          </div>

          {/* Swap Direction Button */}
          <div className="flex justify-center -my-2 relative z-10">
            <button
              onClick={handleSwapTokens}
              className="p-2 bg-white hover:bg-gray-50 rounded-xl border-4 border-white shadow-md transition-all hover:scale-110"
              aria-label="Swap tokens"
            >
              <ArrowDown className="w-5 h-5 text-gray-600" />
            </button>
          </div>

          {/* To Token Input */}
          <div className="bg-gray-50 rounded-2xl p-4 mb-3">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-gray-500">Buy</span>
              <div className="flex items-center gap-1 text-sm text-gray-500">
                <span>Balance:</span>
                <span className="text-gray-700 font-medium">{toToken.balance}</span>
              </div>
            </div>

            <div className="flex items-start gap-3">
              {/* Token Selector */}
              <button
                onClick={() => setIsToModalOpen(true)}
                className="flex items-center gap-2 bg-white hover:bg-gray-50 rounded-xl px-3 py-2 transition-colors border border-gray-200"
              >
                <div className="w-6 h-6 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full" />
                <span className="font-semibold text-gray-900">{toToken.symbol}</span>
                <ChevronDown className="w-4 h-4 text-gray-400" />
              </button>

              {/* Amount Output */}
              <div className="flex-1 text-right">
                <div className={`text-3xl font-normal text-gray-900 ${isLoadingQuote ? "animate-pulse" : ""}`}>
                  {isLoadingQuote ? "..." : toAmount || "0.0"}
                </div>
                {toValue > 0 && <div className="text-sm text-gray-500 mt-1">${toValue.toFixed(2)}</div>}
              </div>
            </div>
          </div>

          {/* Rate & Details */}
          {isValidAmount && !isLoadingQuote && (
            <div className="mb-3">
              <button
                onClick={() => setShowDetails(!showDetails)}
                className="w-full flex items-center justify-between p-3 hover:bg-gray-50 rounded-xl transition-colors group"
              >
                <div className="flex items-center gap-2">
                  <Info className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-600">
                    1 {fromToken.symbol} = {exchangeRate.toFixed(6)} {toToken.symbol}
                  </span>
                </div>
                <ChevronDown
                  className={`w-4 h-4 text-gray-400 transition-transform ${showDetails ? "rotate-180" : ""}`}
                />
              </button>

              {showDetails && (
                <div className="mt-2 p-3 bg-gray-50 rounded-xl space-y-2.5">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Expected output</span>
                    <span className="font-medium text-gray-900">
                      {toAmount} {toToken.symbol}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Minimum received</span>
                    <span className="font-medium text-gray-900">
                      {minimumReceived.toFixed(6)} {toToken.symbol}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Price impact</span>
                    <span className={`font-medium ${priceImpact > 1 ? "text-orange-600" : "text-green-600"}`}>
                      {priceImpact < 0.01 ? "<0.01" : priceImpact.toFixed(2)}%
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Network fee</span>
                    <span className="font-medium text-gray-900">~${networkFee.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Max slippage</span>
                    <span className="font-medium text-gray-900">{slippage}%</span>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Error/Warning Messages */}
          {insufficientBalance && (
            <div className="mb-3 p-3 bg-red-50 border border-red-200 rounded-xl flex items-center gap-2 text-sm text-red-700">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>Insufficient {fromToken.symbol} balance</span>
            </div>
          )}

          {priceImpact > 1 && isValidAmount && (
            <div className="mb-3 p-3 bg-orange-50 border border-orange-200 rounded-xl flex items-center gap-2 text-sm text-orange-700">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>High price impact ({priceImpact.toFixed(2)}%)</span>
            </div>
          )}

          {/* Swap Button */}
          <button
            onClick={handleSwap}
            disabled={!isValidAmount || insufficientBalance || isLoadingQuote}
            className={`w-full py-4 rounded-2xl font-semibold text-base transition-all ${
              !isValidAmount || insufficientBalance || isLoadingQuote
                ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                : "bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] hover:from-[#5558E3] hover:to-[#7C3AED] text-white shadow-lg hover:shadow-xl"
            }`}
          >
            {insufficientBalance
              ? "Insufficient Balance"
              : !isValidAmount
                ? "Enter Amount"
                : isLoadingQuote
                  ? "Fetching best price..."
                  : "Swap"}
          </button>
        </div>
      </div>

      {/* Modals */}
      <TokenSelectorModal
        isOpen={isFromModalOpen}
        onClose={() => setIsFromModalOpen(false)}
        onSelectToken={setFromToken}
        selectedToken={fromToken}
        tokens={TOKENS.filter((t) => t.symbol !== toToken.symbol)}
      />
      <TokenSelectorModal
        isOpen={isToModalOpen}
        onClose={() => setIsToModalOpen(false)}
        onSelectToken={setToToken}
        selectedToken={toToken}
        tokens={TOKENS.filter((t) => t.symbol !== fromToken.symbol)}
      />
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        slippage={slippage}
        onSlippageChange={setSlippage}
      />
      <TransactionModal
        isOpen={txStatus !== "idle"}
        onClose={closeTransactionModal}
        status={txStatus === "idle" ? "pending" : txStatus}
        fromAmount={fromAmount}
        toAmount={toAmount}
        fromToken={fromToken.symbol}
        toToken={toToken.symbol}
        txHash={txHash}
      />
    </>
  )
}
