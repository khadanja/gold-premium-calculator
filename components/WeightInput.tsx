import React from 'react';
import { View, Text, StyleSheet, useColorScheme, TextInput, TouchableOpacity } from 'react-native';
import Animated, { useSharedValue, withTiming, useAnimatedStyle } from 'react-native-reanimated';

interface WeightInputProps {
  weight: string;
  onWeightChange: (weight: string) => void;
  unit: 'g' | 'oz';
  onUnitChange: (unit: 'g' | 'oz') => void;
}

export default function WeightInput({ weight, onWeightChange, unit, onUnitChange }: WeightInputProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  
  // Animation for the toggle switch
  const togglePosition = useSharedValue(unit === 'g' ? 0 : 50);
  
  React.useEffect(() => {
    togglePosition.value = withTiming(unit === 'g' ? 0 : 50, { duration: 250 });
  }, [unit]);
  
  const toggleStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: togglePosition.value }],
    };
  });
  
  return (
    <View style={styles.container}>
      <Text style={[styles.sectionTitle, isDark ? styles.darkText : styles.lightText]}>
        Weight
      </Text>
      
      <View style={styles.inputRow}>
        <View style={[
          styles.inputContainer, 
          styles.weightInput,
          isDark ? styles.darkInput : styles.lightInput
        ]}>
          <TextInput
            style={[styles.input, isDark ? styles.darkText : styles.lightText]}
            value={weight}
            onChangeText={onWeightChange}
            keyboardType="numeric"
            placeholderTextColor={isDark ? '#777' : '#999'}
          />
        </View>
        
        <View style={[
          styles.unitToggleContainer,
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
            style={[styles.unitButton, styles.leftUnitButton]}
            onPress={() => onUnitChange('g')}
          >
            <Text style={[
              styles.unitText,
              unit === 'g' ? styles.activeUnitText : isDark ? styles.darkSubtext : styles.lightSubtext
            ]}>
              g
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.unitButton, styles.rightUnitButton]}
            onPress={() => onUnitChange('oz')}
          >
            <Text style={[
              styles.unitText,
              unit === 'oz' ? styles.activeUnitText : isDark ? styles.darkSubtext : styles.lightSubtext
            ]}>
              oz
            </Text>
          </TouchableOpacity>
        </View>
      </View>
      
      <Text style={[styles.unitLabel, isDark ? styles.darkSubtext : styles.lightSubtext]}>
        {unit === 'g' ? 'Grams' : 'Troy Ounces'}
      </Text>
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
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  inputContainer: {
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
  weightInput: {
    flex: 2,
    marginRight: 8,
  },
  input: {
    flex: 1,
    fontSize: 18,
    fontFamily: 'Inter-Regular',
    height: '100%',
  },
  unitToggleContainer: {
    flex: 1,
    flexDirection: 'row',
    borderRadius: 8,
    height: 48,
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
  unitButton: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  leftUnitButton: {
    borderTopLeftRadius: 8,
    borderBottomLeftRadius: 8,
  },
  rightUnitButton: {
    borderTopRightRadius: 8,
    borderBottomRightRadius: 8,
  },
  unitText: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
  },
  activeUnitText: {
    color: '#000000',
  },
  unitLabel: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
  },
});