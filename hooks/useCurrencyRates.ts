import { useState, useEffect } from 'react';

// Mock exchange rates data (for development/demo purposes)
const MOCK_RATES = {
  USD: 1,
  EUR: 0.91,
  GBP: 0.77,
  JPY: 146.23,
  CHF: 0.87,
  CAD: 1.35,
  AUD: 1.48,
  CNY: 7.16,
  INR: 83.22,
};

export function useCurrencyRates() {
  const [rates, setRates] = useState(MOCK_RATES);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  
  const fetchRates = async () => {
    setLoading(true);
    setError(null);
    
    try {
      // In a real app, we would fetch from an API like this:
      // const response = await fetch('https://api.exchangerate-api.com/v4/latest/USD');
      // const data = await response.json();
      // setRates(data.rates);
      
      // For demo purposes, we'll just add some random variation to our mock rates
      const updatedRates = { ...MOCK_RATES };
      Object.keys(updatedRates).forEach(currency => {
        if (currency !== 'USD') {
          const variation = (Math.random() - 0.5) * 0.02; // +/- 1% random variation
          updatedRates[currency as keyof typeof MOCK_RATES] = 
            MOCK_RATES[currency as keyof typeof MOCK_RATES] * (1 + variation);
        }
      });
      
      setRates(updatedRates);
      setLastUpdated(new Date());
    } catch (err) {
      setError('Failed to fetch currency rates');
      console.error('Currency rates fetch error:', err);
    } finally {
      setLoading(false);
    }
  };
  
  useEffect(() => {
    fetchRates();
    
    // Set up an interval to refresh rates periodically
    const interval = setInterval(fetchRates, 60000); // Refresh every minute
    
    return () => clearInterval(interval);
  }, []);
  
  return { rates, loading, error, lastUpdated, fetchRates };
}