"use client"

import { useState } from "react"
import { X } from "lucide-react"

interface SettingsModalProps {
  isOpen: boolean
  onClose: () => void
  slippage: number
  onSlippageChange: (value: number) => void
}

export function SettingsModal({ isOpen, onClose, slippage, onSlippageChange }: SettingsModalProps) {
  const [customSlippage, setCustomSlippage] = useState(slippage.toString())
  const [deadline, setDeadline] = useState("20")

  if (!isOpen) return null

  const presetSlippages = [0.1, 0.5, 1.0]

  const handleSlippageChange = (value: number) => {
    onSlippageChange(value)
    setCustomSlippage(value.toString())
  }

  const handleCustomSlippageChange = (value: string) => {
    setCustomSlippage(value)
    const numValue = Number.parseFloat(value)
    if (!Number.isNaN(numValue) && numValue > 0 && numValue <= 50) {
      onSlippageChange(numValue)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Settings</h3>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-lg transition-colors">
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Slippage Tolerance */}
          <div>
            <label className="text-sm font-medium text-gray-700 mb-3 block">Slippage tolerance</label>
            <div className="flex gap-2 mb-3">
              {presetSlippages.map((preset) => (
                <button
                  key={preset}
                  onClick={() => handleSlippageChange(preset)}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    slippage === preset
                      ? "bg-blue-100 text-blue-600 border-2 border-blue-600"
                      : "bg-gray-100 text-gray-700 border-2 border-transparent hover:bg-gray-200"
                  }`}
                >
                  {preset}%
                </button>
              ))}
            </div>
            <div className="relative">
              <input
                type="text"
                value={customSlippage}
                onChange={(e) => handleCustomSlippageChange(e.target.value)}
                placeholder="Custom"
                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg outline-none focus:border-blue-500 transition-colors"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500">%</span>
            </div>
            {Number.parseFloat(customSlippage) > 5 && (
              <p className="text-xs text-orange-600 mt-2">High slippage tolerance may result in unfavorable rates</p>
            )}
          </div>

          {/* Transaction Deadline */}
          <div>
            <label className="text-sm font-medium text-gray-700 mb-3 block">Transaction deadline</label>
            <div className="relative">
              <input
                type="text"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg outline-none focus:border-blue-500 transition-colors"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500">minutes</span>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              Your transaction will revert if pending for more than this time
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
