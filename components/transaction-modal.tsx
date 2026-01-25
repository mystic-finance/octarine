"use client"

import { CheckCircle, XCircle, Loader2, ExternalLink } from "lucide-react"

interface TransactionModalProps {
  isOpen: boolean
  onClose: () => void
  status: "pending" | "success" | "error"
  fromAmount: string
  toAmount: string
  fromToken: string
  toToken: string
  txHash?: string
}

export function TransactionModal({
  isOpen,
  onClose,
  status,
  fromAmount,
  toAmount,
  fromToken,
  toToken,
  txHash,
}: TransactionModalProps) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8 text-center">
        {status === "pending" && (
          <>
            <div className="flex justify-center mb-4">
              <Loader2 className="w-16 h-16 text-blue-600 animate-spin" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Transaction Pending</h3>
            <p className="text-gray-600 mb-4">
              Swapping {fromAmount} {fromToken} for {toAmount} {toToken}
            </p>
            <p className="text-sm text-gray-500">Confirm this transaction in your wallet</p>
          </>
        )}

        {status === "success" && (
          <>
            <div className="flex justify-center mb-4">
              <CheckCircle className="w-16 h-16 text-green-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Transaction Successful</h3>
            <p className="text-gray-600 mb-6">
              Swapped {fromAmount} {fromToken} for {toAmount} {toToken}
            </p>
            {txHash && (
              <a
                href={`https://etherscan.io/tx/${txHash}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 text-sm font-medium mb-6"
              >
                View on Explorer
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
            <button
              onClick={onClose}
              className="w-full py-3 bg-[#6366F1] hover:bg-[#5558E3] text-white font-semibold rounded-xl transition-colors"
            >
              Close
            </button>
          </>
        )}

        {status === "error" && (
          <>
            <div className="flex justify-center mb-4">
              <XCircle className="w-16 h-16 text-red-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Transaction Failed</h3>
            <p className="text-gray-600 mb-6">The transaction was rejected or failed to execute</p>
            <button
              onClick={onClose}
              className="w-full py-3 bg-gray-600 hover:bg-gray-700 text-white font-semibold rounded-xl transition-colors"
            >
              Close
            </button>
          </>
        )}
      </div>
    </div>
  )
}
