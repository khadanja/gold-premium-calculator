import React from 'react';
import { View, Text, StyleSheet, useColorScheme, TextInput, TouchableOpacity } from 'react-native';
import { getCurrencySymbol } from '@/utils/formatting';
import Animated, { useSharedValue, withTiming, useAnimatedStyle } from 'react-native-reanimated';

interface PremiumInputProps {
  type: 'percentage' | 'fixed';
  onTypeChange: (type: 'percentage' | 'fixed') => void;
  value: string;
  onValueChange: (value: string) => void;
  currency: string;
}

export default function PremiumInput({ 
  type, 
  onTypeChange, 
  value, 
  onValueChange,
  currency
}: PremiumInputProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  
  // Animation for the toggle switch
  const togglePosition = useSharedValue(type === 'percentage' ? 0 : 50);
  
  React.useEffect(() => {
    togglePosition.value = withTiming(type === 'percentage' ? 0 : 50, { duration: 250 });
  }, [type]);
  
  const toggleStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: togglePosition.value }],
    };
  });
  
  const currencySymbol = getCurrencySymbol(currency);
  
  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={[styles.sectionTitle, isDark ? styles.darkText : styles.lightText]}>
          Premium
        </Text>
        
        <View style={[
          styles.typeToggleContainer,
          isDark ? styles.darkInput : styles.lightInput
        ]}>
          <Animated.View 
            style={[
              styles.toggleIndicator,
              isDark ? styles.darkToggle : styles.lightToggle,
              toggleStyle
            ]}
          />
          
          <TouchableOpacity 
            style={[styles.typeButton, styles.leftTypeButton]}
            onPress={() => onTypeChange('percentage')}
          >
            <Text style={[
              styles.typeText,
              type === 'percentage' ? styles.activeTypeText : isDark ? styles.darkSubtext : styles.lightSubtext
            ]}>
              %
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.typeButton, styles.rightTypeButton]}
            onPress={() => onTypeChange('fixed')}
          >
            <Text style={[
              styles.typeText,
              type === 'fixed' ? styles.activeTypeText : isDark ? styles.darkSubtext : styles.lightSubtext
            ]}>
              {currencySymbol}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
      
      <View style={[
        styles.inputContainer,
        isDark ? styles.darkInput : styles.lightInput
      ]}>
        <Text style={[styles.inputPrefix, isDark ? styles.darkText : styles.lightText]}>
          {type === 'percentage' ? '%' : currencySymbol}
        </Text>
        <TextInput
          style={[styles.input, isDark ? styles.darkText : styles.lightText]}
          value={value}
          onChangeText={onValueChange}
          keyboardType="numeric"
          placeholderTextColor={isDark ? '#777' : '#999'}
        />
      </View>
      
      <Text style={[styles.helperText, isDark ? styles.darkSubtext : styles.lightSubtext]}>
        {type === 'percentage' 
          ? 'Premium as percentage of spot price' 
          : 'Fixed premium amount per unit'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontFamily: 'Inter-Medium',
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
  typeToggleContainer: {
    flexDirection: 'row',
    borderRadius: 8,
    height: 36,
    width: 100,
    position: 'relative',
    overflow: 'hidden',
  },
  toggleIndicator: {
    position: 'absolute',
    width: '50%',
    height: '100%',
    borderRadius: 8,
  },
  darkToggle: {
    backgroundColor: '#D4AF37',
  },
  lightToggle: {
    backgroundColor: '#F5DD4B',
  },
  typeButton: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  leftTypeButton: {
    borderTopLeftRadius: 8,
    borderBottomLeftRadius: 8,
  },
  rightTypeButton: {
    borderTopRightRadius: 8,
    borderBottomRightRadius: 8,
  },
  typeText: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
  },
  activeTypeText: {
    color: '#000000',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 48,
    marginBottom: 4,
  },
  darkInput: {
    backgroundColor: '#2C2C2C',
  },
  lightInput: {
    backgroundColor: '#F5F5F5',
  },
  inputPrefix: {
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
  helperText: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
  },
});