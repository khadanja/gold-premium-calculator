import { currencies } from '@/constants/currencies';

export function formatCurrency(amount: number, currencyCode: string): string {
  const currency = currencies.find(c => c.code === currencyCode);
  
  if (!currency) {
    return `${amount.toFixed(2)}`;
  }
  
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currencyCode,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function getCurrencySymbol(currencyCode: string): string {
  const currency = currencies.find(c => c.code === currencyCode);
  return currency?.symbol || '$';
}

export function formatWeight(weight: number, unit: 'g' | 'oz'): string {
  if (unit === 'g') {
    return `${weight.toFixed(2)} g`;
  } else {
    return `${weight.toFixed(3)} oz`;
  }
}

export function formatPercentage(value: number): string {
  return `${value.toFixed(2)}%`;
}