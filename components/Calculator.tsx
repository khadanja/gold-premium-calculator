import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, useColorScheme, TouchableOpacity, TextInput } from 'react-native';
import { useCurrencyRates } from '@/hooks/useCurrencyRates';
import CurrencySelector from './CurrencySelector';
import WeightInput from './WeightInput';
import PremiumInput from './PremiumInput';
import ResultDisplay from './ResultDisplay';
import { formatCurrency } from '@/utils/formatting';
import { useSettings } from '@/context/SettingsContext';
import Animated, { useSharedValue, withTiming, useAnimatedStyle } from 'react-native-reanimated';

export default function Calculator() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const { settings } = useSettings();
  
  // Initial states based on settings
  const [goldSpotUSD, setGoldSpotUSD] = useState('1975.30');
  const [currency, setCurrency] = useState('USD');
  const [weight, setWeight] = useState('1');
  const [weightUnit, setWeightUnit] = useState(settings.defaultUnit);
  const [premiumType, setPremiumType] = useState('percentage'); // 'percentage' or 'fixed'
  const [premiumValue, setPremiumValue] = useState('5'); // Default 5% premium
  
  const { rates, loading, error, fetchRates } = useCurrencyRates();
  
  // Animation values
  const cardOpacity = useSharedValue(0);
  const cardTranslateY = useSharedValue(20);
  
  useEffect(() => {
    // Animate in on mount
    cardOpacity.value = withTiming(1, { duration: 500 });
    cardTranslateY.value = withTiming(0, { duration: 500 });
    
    // Fetch latest rates on mount
    fetchRates();
    
    // Setup interval for live updates if enabled
    if (settings.liveUpdates) {
      const interval = setInterval(() => {
        fetchRates();
      }, 60000); // Update every minute
      
      return () => clearInterval(interval);
    }
  }, [settings.liveUpdates]);
  
  // Calculate spot price in selected currency
  const goldSpotInSelectedCurrency = parseFloat(goldSpotUSD) * (rates[currency] || 1);
  
  // Calculate weight in troy ounces
  const weightInOz = weightUnit === 'oz' 
    ? parseFloat(weight) 
    : parseFloat(weight) / 31.1035; // Convert grams to troy ounces
  
  // Calculate premium amount
  const premiumAmount = premiumType === 'percentage'
    ? (goldSpotInSelectedCurrency * weightInOz * parseFloat(premiumValue || '0')) / 100
    : parseFloat(premiumValue || '0') * weightInOz;
  
  // Calculate final price
  const finalPrice = goldSpotInSelectedCurrency * weightInOz + premiumAmount;
  
  const animatedCardStyle = useAnimatedStyle(() => {
    return {
      opacity: cardOpacity.value,
      transform: [{ translateY: cardTranslateY.value }],
    };
  });
  
  const handleCurrencyChange = (newCurrency: string) => {
    setCurrency(newCurrency);
  };
  
  const handleWeightUnitChange = (newUnit: 'g' | 'oz') => {
    // Convert the weight value when changing units
    if (newUnit === 'g' && weightUnit === 'oz') {
      setWeight((parseFloat(weight) * 31.1035).toFixed(2));
    } else if (newUnit === 'oz' && weightUnit === 'g') {
      setWeight((parseFloat(weight) / 31.1035).toFixed(3));
    }
    
    setWeightUnit(newUnit);
  };
  
  return (
    <Animated.View style={[
      styles.container,
      isDark ? styles.darkContainer : styles.lightContainer,
      animatedCardStyle
    ]}>
      <View style={styles.header}>
        <Text style={[styles.title, isDark ? styles.darkText : styles.lightText]}>
          Gold Premium Calculator
        </Text>
      </View>
      
      <View style={styles.inputSection}>
        <Text style={[styles.sectionTitle, isDark ? styles.darkText : styles.lightText]}>
          Gold Spot Price (USD)
        </Text>
        <View style={[styles.inputContainer, isDark ? styles.darkInput : styles.lightInput]}>
          <Text style={[styles.currencySymbol, isDark ? styles.darkText : styles.lightText]}>
            $
          </Text>
          <TextInput
            style={[styles.input, isDark ? styles.darkText : styles.lightText]}
            value={goldSpotUSD}
            onChangeText={setGoldSpotUSD}
            keyboardType="numeric"
            placeholderTextColor={isDark ? '#777' : '#999'}
          />
        </View>
      </View>
      
      <CurrencySelector
        selectedCurrency={currency}
        onCurrencyChange={handleCurrencyChange}
      />
      
      <WeightInput
        weight={weight}
        onWeightChange={setWeight}
        unit={weightUnit}
        onUnitChange={handleWeightUnitChange}
      />
      
      <PremiumInput
        type={premiumType}
        onTypeChange={setPremiumType}
        value={premiumValue}
        onValueChange={setPremiumValue}
        currency={currency}
      />
      
      <ResultDisplay
        spotPrice={goldSpotInSelectedCurrency}
        weight={weightInOz}
        premiumAmount={premiumAmount}
        finalPrice={finalPrice}
        currency={currency}
      />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  darkContainer: {
    backgroundColor: '#1E1E1E',
  },
  lightContainer: {
    backgroundColor: '#FFFFFF',
  },
  header: {
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontFamily: 'Inter-Bold',
    textAlign: 'center',
  },
  darkText: {
    color: '#FFFFFF',
  },
  lightText: {
    color: '#000000',
  },
  inputSection: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontFamily: 'Inter-Medium',
    marginBottom: 8,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 48,
  },
  darkInput: {
    backgroundColor: '#2C2C2C',
  },
  lightInput: {
    backgroundColor: '#F5F5F5',
  },
  currencySymbol: {
    fontSize: 18,
    fontFamily: 'Inter-Medium',
    marginRight: 8,
  },
  input: {
    flex: 1,
    fontSize: 18,
    fontFamily: 'Inter-Regular',
    height: '100%',
  },
});