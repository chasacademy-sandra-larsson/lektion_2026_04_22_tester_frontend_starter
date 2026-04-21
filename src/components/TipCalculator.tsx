import { useState } from 'react'
import { calculateTip, calculateTotal, formatCurrency } from '../utils/calculateTip'

const TIP_OPTIONS = [10, 15, 20, 25]

export function TipCalculator() {
  const [amount, setAmount] = useState('')
  const [tipPercent, setTipPercent] = useState(15)
  const [customTip, setCustomTip] = useState('')

  const parsedAmount = parseFloat(amount) || 0
  const activeTip = customTip ? parseFloat(customTip) || 0 : tipPercent
  const tip = calculateTip(parsedAmount, activeTip)
  const total = calculateTotal(parsedAmount, activeTip)

  function handleTipClick(percent: number) {
    setTipPercent(percent)
    setCustomTip('')
  }

  return (
    <div className="bg-white rounded-xl p-8 max-w-md w-full shadow-lg">
      <h1 className="text-2xl font-bold text-center mb-6">Tipskalkylator</h1>

      <div className="mb-4">
        <label htmlFor="amount" className="block text-sm font-medium text-gray-600 mb-1">
          Belopp (kr)
        </label>
        <input
          id="amount"
          type="number"
          min="0"
          step="0.01"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="0.00"
          className="w-full px-3 py-2 border-2 border-gray-200 rounded-lg text-base focus:outline-none focus:border-indigo-500 transition-colors"
        />
      </div>

      <div className="mb-4">
        <p className="text-sm font-medium text-gray-600 mb-2">Välj dricks:</p>
        <div className="flex flex-wrap gap-2">
          {TIP_OPTIONS.map((percent) => (
            <button
              key={percent}
              className={`px-4 py-2 border-2 rounded-lg text-sm cursor-pointer transition-all ${
                activeTip === percent && !customTip
                  ? 'bg-indigo-500 text-white border-indigo-500'
                  : 'border-gray-200 bg-white hover:border-indigo-500'
              }`}
              onClick={() => handleTipClick(percent)}
            >
              {percent}%
            </button>
          ))}
        </div>
      </div>

      <div className="mb-4">
        <label htmlFor="custom-tip" className="block text-sm font-medium text-gray-600 mb-1">
          Egen procent
        </label>
        <input
          id="custom-tip"
          type="number"
          min="0"
          value={customTip}
          onChange={(e) => setCustomTip(e.target.value)}
          placeholder="Valfritt"
          className="w-full px-3 py-2 border-2 border-gray-200 rounded-lg text-base focus:outline-none focus:border-indigo-500 transition-colors"
        />
      </div>

      <div className="mt-6 pt-4 border-t-2 border-gray-100">
        <div className="flex justify-between py-1 text-base">
          <span>Dricks</span>
          <span data-testid="tip-amount">{formatCurrency(tip)}</span>
        </div>
        <div className="flex justify-between py-2 mt-2 border-t border-gray-200 text-xl font-bold">
          <span>Totalt</span>
          <span data-testid="total-amount">{formatCurrency(total)}</span>
        </div>
      </div>
    </div>
  )
}
