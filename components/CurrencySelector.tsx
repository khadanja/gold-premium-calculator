import React from 'react';
import { View, Text, StyleSheet, useColorScheme, ScrollView, TouchableOpacity } from 'react-native';
import { currencies } from '@/constants/currencies';
import Animated, { useAnimatedStyle, withTiming, useSharedValue } from 'react-native-reanimated';

interface CurrencySelectorProps {
  selectedCurrency: string;
  onCurrencyChange: (currency: string) => void;
}

export default function CurrencySelector({ selectedCurrency, onCurrencyChange }: CurrencySelectorProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  
  // Animation for selected indicator
  const indicatorPosition = useSharedValue(0);
  
  // Find the index of the selected currency
  const selectedIndex = currencies.findIndex(c => c.code === selectedCurrency);
  
  // Update the indicator position when the selected currency changes
  React.useEffect(() => {
    const position = selectedIndex * 72; // Each currency button is 72px wide
    indicatorPosition.value = withTiming(position, { duration: 300 });
  }, [selectedCurrency]);
  
  const indicatorStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: indicatorPosition.value }],
    };
  });
  
  return (
    <View style={styles.container}>
      <Text style={[styles.sectionTitle, isDark ? styles.darkText : styles.lightText]}>
        Currency
      </Text>
      
      <View style={[styles.selectorContainer, isDark ? styles.darkSelector : styles.lightSelector]}>
        <Animated.View style={[
          styles.selectedIndicator,
          { backgroundColor: isDark ? '#D4AF37' : '#F5DD4B' },
          indicatorStyle
        ]} />
        
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.currenciesContainer}
        >
          {currencies.map((currency) => (
            <TouchableOpacity
              key={currency.code}
              style={[
                styles.currencyButton,
                selectedCurrency === currency.code && styles.selectedCurrency
              ]}
              onPress={() => onCurrencyChange(currency.code)}
            >
              <Text style={[
                styles.currencyCode,
                isDark ? styles.darkText : styles.lightText,
                selectedCurrency === currency.code && styles.selectedText
              ]}>
                {currency.code}
              </Text>
              <Text style={[
                styles.currencySymbol,
                isDark ? styles.darkSubtext : styles.lightSubtext,
                selectedCurrency === currency.code && styles.selectedText
              ]}>
                {currency.symbol}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontFamily: 'Inter-Medium',
    marginBottom: 8,
  },
  darkText: {
    color: '#FFFFFF',
  },
  lightText: {
    color: '#000000',
  },
  darkSubtext: {
    color: '#AAAAAA',
  },
  lightSubtext: {
    color: '#666666',
  },
  selectorContainer: {
    borderRadius: 8,
    height: 56,
    position: 'relative',
    overflow: 'hidden',
  },
  darkSelector: {
    backgroundColor: '#2C2C2C',
  },
  lightSelector: {
    backgroundColor: '#F5F5F5',
  },
  selectedIndicator: {
    position: 'absolute',
    width: 72,
    height: '100%',
    borderRadius: 8,
    zIndex: 1,
  },
  currenciesContainer: {
    height: '100%',
  },
  currencyButton: {
    width: 72,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2,
  },
  selectedCurrency: {
    // The selected state is handled by the animated indicator
  },
  currencyCode: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
  },
  currencySymbol: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    marginTop: 2,
  },
  selectedText: {
    color: '#000000',
  },
});