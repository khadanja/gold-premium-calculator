import React, { createContext, useContext, useState, useEffect } from 'react';

type WeightUnit = 'g' | 'oz';

interface SavedCalculation {
  id: string;
  date: string;
  spotPrice: number;
  weight: number;
  weightUnit: WeightUnit;
  premium: number;
  premiumType: 'percentage' | 'fixed';
  currency: string;
  finalPrice: number;
}

interface SettingsContextType {
  settings: {
    defaultUnit: WeightUnit;
    defaultCurrency: string;
    liveUpdates: boolean;
    savedCalculations: SavedCalculation[];
  };
  updateSettings: (newSettings: any) => void;
  saveCalculation: (calculation: Omit<SavedCalculation, 'id' | 'date'>) => void;
}

const defaultSettings = {
  defaultUnit: 'g' as WeightUnit,
  defaultCurrency: 'USD',
  liveUpdates: true,
  savedCalculations: [] as SavedCalculation[],
};

const SettingsContext = createContext<SettingsContextType>({
  settings: defaultSettings,
  updateSettings: () => {},
  saveCalculation: () => {},
});

export const SettingsProvider = ({ children }: { children: React.ReactNode }) => {
  const [settings, setSettings] = useState(defaultSettings);

  // Load settings from storage on mount
  useEffect(() => {
    // In a real app, we would load from AsyncStorage
    // For now, just use the default settings
  }, []);

  const updateSettings = (newSettings: any) => {
    const updated = { ...settings, ...newSettings };
    setSettings(updated);
    
    // In a real app, we would save to AsyncStorage
  };

  const saveCalculation = (calculation: Omit<SavedCalculation, 'id' | 'date'>) => {
    const newCalculation: SavedCalculation = {
      ...calculation,
      id: Date.now().toString(),
      date: new Date().toISOString(),
    };
    
    const updatedCalculations = [
      newCalculation,
      ...settings.savedCalculations,
    ].slice(0, 10); // Keep only the 10 most recent calculations
    
    updateSettings({
      savedCalculations: updatedCalculations,
    });
  };

  return (
    <SettingsContext.Provider
      value={{
        settings,
        updateSettings,
        saveCalculation,
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => useContext(SettingsContext);