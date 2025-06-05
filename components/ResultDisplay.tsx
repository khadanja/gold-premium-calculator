import React, { useEffect } from 'react';
import { View, Text, StyleSheet, useColorScheme } from 'react-native';
import { formatCurrency } from '@/utils/formatting';
import Animated, { 
  useSharedValue, 
  withTiming, 
  useAnimatedStyle,
  Easing 
} from 'react-native-reanimated';

interface ResultDisplayProps {
  spotPrice: number;
  weight: number;
  premiumAmount: number;
  finalPrice: number;
  currency: string;
}

export default function ResultDisplay({ 
  spotPrice, 
  weight, 
  premiumAmount, 
  finalPrice,
  currency
}: ResultDisplayProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  
  // Animation values
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(20);
  
  // Animated values for each price
  const animatedSpotValue = useSharedValue(0);
  const animatedPremiumValue = useSharedValue(0);
  const animatedTotalValue = useSharedValue(0);
  
  useEffect(() => {
    // Animate container on mount
    opacity.value = withTiming(1, { duration: 300 });
    translateY.value = withTiming(0, { duration: 300 });
    
    // Animate values when they change
    animatedSpotValue.value = withTiming(spotPrice * weight, { 
      duration: 800, 
      easing: Easing.out(Easing.cubic) 
    });
    
    animatedPremiumValue.value = withTiming(premiumAmount, { 
      duration: 800, 
      easing: Easing.out(Easing.cubic) 
    });
    
    animatedTotalValue.value = withTiming(finalPrice, { 
      duration: 800, 
      easing: Easing.out(Easing.cubic) 
    });
  }, [spotPrice, weight, premiumAmount, finalPrice]);
  
  const containerStyle = useAnimatedStyle(() => {
    return {
      opacity: opacity.value,
      transform: [{ translateY: translateY.value }],
    };
  });
  
  return (
    <Animated.View 
      style={[
        styles.container,
        isDark ? styles.darkResultContainer : styles.lightResultContainer,
        containerStyle
      ]}
    >
      <Text style={[styles.resultTitle, styles.goldText]}>
        Result
      </Text>
      
      <View style={styles.resultRow}>
        <Text style={[styles.resultLabel, isDark ? styles.darkText : styles.lightText]}>
          Spot Value:
        </Text>
        <Animated.Text 
          style={[styles.resultValue, isDark ? styles.darkText : styles.lightText]}
        >
          {formatCurrency(spotPrice * weight, currency)}
        </Animated.Text>
      </View>
      
      <View style={styles.resultRow}>
        <Text style={[styles.resultLabel, isDark ? styles.darkText : styles.lightText]}>
          Premium:
        </Text>
        <Animated.Text 
          style={[styles.resultValue, isDark ? styles.darkText : styles.lightText]}
        >
          {formatCurrency(premiumAmount, currency)}
        </Animated.Text>
      </View>
      
      <View style={styles.divider} />
      
      <View style={styles.resultRow}>
        <Text style={[styles.totalLabel, isDark ? styles.darkText : styles.lightText]}>
          Total Price:
        </Text>
        <Animated.Text 
          style={[styles.totalValue, styles.goldText]}
        >
          {formatCurrency(finalPrice, currency)}
        </Animated.Text>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 16,
    padding: 20,
    marginTop: 8,
  },
  darkResultContainer: {
    backgroundColor: '#2C2C2C',
  },
  lightResultContainer: {
    backgroundColor: '#F5F5F5',
  },
  resultTitle: {
    fontSize: 20,
    fontFamily: 'Inter-Bold',
    marginBottom: 16,
    textAlign: 'center',
  },
  resultRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  resultLabel: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
  },
  resultValue: {
    fontSize: 16,
    fontFamily: 'Inter-Medium',
  },
  divider: {
    height: 1,
    backgroundColor: '#D4AF37',
    marginVertical: 12,
    opacity: 0.5,
  },
  totalLabel: {
    fontSize: 18,
    fontFamily: 'Inter-SemiBold',
  },
  totalValue: {
    fontSize: 22,
    fontFamily: 'Inter-Bold',
  },
  darkText: {
    color: '#FFFFFF',
  },
  lightText: {
    color: '#000000',
  },
  goldText: {
    color: '#D4AF37',
  },
});