export function calculateTip(amount: number, tipPercent: number): number {
  if (amount < 0) return 0
  if (tipPercent < 0) return 0
  return Math.round(amount * (tipPercent / 100) * 100) / 100
}

export function calculateTotal(amount: number, tipPercent: number): number {
  return amount + calculateTip(amount, tipPercent)
}

export function formatCurrency(amount: number): string {
  return `${amount.toFixed(2)} kr`
}
