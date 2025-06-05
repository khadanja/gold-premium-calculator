import React, { createContext, useContext, useState, useEffect } from 'react';
import { useCurrencyRates } from '@/hooks/useCurrencyRates';

interface CurrencyContextType {
  currency: string;
  setCurrency: (currency: string) => void;
  convertAmount: (amount: number, fromCurrency: string, toCurrency: string) => number;
}

const CurrencyContext = createContext<CurrencyContextType>({
  currency: 'USD',
  setCurrency: () => {},
  convertAmount: () => 0,
});

export const CurrencyProvider = ({ children }: { children: React.ReactNode }) => {
  const [currency, setCurrency] = useState('USD');
  const { rates, loading, error } = useCurrencyRates();
  
  const convertAmount = (amount: number, fromCurrency: string, toCurrency: string): number => {
    if (fromCurrency === toCurrency) return amount;
    
    // Convert from source currency to USD
    const amountInUSD = fromCurrency === 'USD' 
      ? amount 
      : amount / (rates[fromCurrency] || 1);
    
    // Convert from USD to target currency
    return toCurrency === 'USD'
      ? amountInUSD
      : amountInUSD * (rates[toCurrency] || 1);
  };
  
  return (
    <CurrencyContext.Provider
      value={{
        currency,
        setCurrency,
        convertAmount,
      }}
    >
      {children}
    </CurrencyContext.Provider>
  );
};

export const useCurrency = () => useContext(CurrencyContext);