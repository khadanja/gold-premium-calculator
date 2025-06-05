import React from 'react';
import { View, Text, StyleSheet, useColorScheme, Dimensions } from 'react-native';
import Animated, { useSharedValue, withTiming, useAnimatedStyle } from 'react-native-reanimated';
import { TouchableOpacity } from 'react-native-gesture-handler';

// Mock data for the chart
const mockPriceData = [
  { date: '1 Day', prices: [1970, 1975, 1968, 1985, 1982, 1990, 1995] },
  { date: '1 Week', prices: [1955, 1970, 1980, 1975, 1990, 1985, 1995] },
  { date: '1 Month', prices: [1920, 1940, 1950, 1975, 1980, 1985, 1995] },
  { date: '3 Months', prices: [1880, 1900, 1950, 1975, 1940, 1960, 1995] },
  { date: '1 Year', prices: [1700, 1750, 1800, 1850, 1900, 1950, 1995] },
];

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CHART_WIDTH = SCREEN_WIDTH - 48; // Accounting for padding
const CHART_HEIGHT = 200;

export default function PriceChart() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const [activeTimeframe, setActiveTimeframe] = React.useState(0);
  
  // Animation for chart lines
  const chartOpacity = useSharedValue(0);
  const chartHeight = useSharedValue(0);
  
  React.useEffect(() => {
    // Animate chart in on mount
    chartOpacity.value = withTiming(1, { duration: 800 });
    chartHeight.value = withTiming(CHART_HEIGHT, { duration: 800 });
    
    // Reset and restart animation when timeframe changes
    chartOpacity.value = 0;
    chartHeight.value = 0;
    
    setTimeout(() => {
      chartOpacity.value = withTiming(1, { duration: 800 });
      chartHeight.value = withTiming(CHART_HEIGHT, { duration: 800 });
    }, 50);
  }, [activeTimeframe]);
  
  const chartAnimatedStyle = useAnimatedStyle(() => {
    return {
      opacity: chartOpacity.value,
      height: chartHeight.value,
    };
  });
  
  const data = mockPriceData[activeTimeframe].prices;
  const maxPrice = Math.max(...data);
  const minPrice = Math.min(...data);
  const priceRange = maxPrice - minPrice;
  
  // Calculate points for the chart line
  const points = data.map((price, index) => {
    const x = (index / (data.length - 1)) * CHART_WIDTH;
    const y = CHART_HEIGHT - ((price - minPrice) / priceRange) * CHART_HEIGHT;
    return { x, y };
  });
  
  // Convert points to SVG path
  const linePath = points.reduce((path, point, index) => {
    return path + (index === 0 ? `M ${point.x},${point.y}` : ` L ${point.x},${point.y}`);
  }, '');
  
  return (
    <View style={[
      styles.container,
      isDark ? styles.darkContainer : styles.lightContainer
    ]}>
      <View style={styles.chartHeader}>
        <Text style={[styles.currentPrice, isDark ? styles.darkText : styles.lightText]}>
          $1,995.30
        </Text>
        <Text style={[styles.priceChange, styles.positiveChange]}>
          +$24.80 (1.26%)
        </Text>
      </View>
      
      <Animated.View style={[styles.chartContainer, chartAnimatedStyle]}>
        <View style={styles.chartBackground}>
          {[0, 1, 2, 3].map((line) => (
            <View 
              key={line} 
              style={[
                styles.gridLine,
                { top: (CHART_HEIGHT / 4) * line },
                isDark ? styles.darkGridLine : styles.lightGridLine
              ]} 
            />
          ))}
        </View>
        
        <View style={styles.chartContent}>
          <View style={styles.chartLine}>
            <svg width={CHART_WIDTH} height={CHART_HEIGHT}>
              <path
                d={linePath}
                stroke="#D4AF37"
                strokeWidth="2"
                fill="none"
              />
            </svg>
          </View>
          
          <View style={[
            styles.chartFill,
            isDark ? styles.darkChartFill : styles.lightChartFill
          ]}>
            <svg width={CHART_WIDTH} height={CHART_HEIGHT}>
              <path
                d={`${linePath} L ${CHART_WIDTH},${CHART_HEIGHT} L 0,${CHART_HEIGHT} Z`}
                fill="url(#goldGradient)"
                opacity="0.2"
              />
              <defs>
                <linearGradient id="goldGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
                </linearGradient>
              </defs>
            </svg>
          </View>
        </View>
      </Animated.View>
      
      <View style={styles.timeframeSelector}>
        {mockPriceData.map((data, index) => (
          <TouchableOpacity
            key={data.date}
            style={[
              styles.timeframeButton,
              activeTimeframe === index && styles.activeTimeframe
            ]}
            onPress={() => setActiveTimeframe(index)}
          >
            <Text style={[
              styles.timeframeText,
              activeTimeframe === index ? styles.activeTimeframeText : isDark ? styles.darkSubtext : styles.lightSubtext
            ]}>
              {data.date}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
  },
  darkContainer: {
    backgroundColor: '#1E1E1E',
  },
  lightContainer: {
    backgroundColor: '#FFFFFF',
  },
  chartHeader: {
    marginBottom: 16,
  },
  currentPrice: {
    fontSize: 24,
    fontFamily: 'Inter-Bold',
  },
  priceChange: {
    fontSize: 16,
    fontFamily: 'Inter-Medium',
    marginTop: 4,
  },
  positiveChange: {
    color: '#4CAF50',
  },
  negativeChange: {
    color: '#F44336',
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
  chartContainer: {
    height: CHART_HEIGHT,
    marginBottom: 16,
    position: 'relative',
  },
  chartBackground: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  },
  gridLine: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 1,
  },
  darkGridLine: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  lightGridLine: {
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
  },
  chartContent: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  },
  chartLine: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  },
  chartFill: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  },
  darkChartFill: {
    // Dark mode specific styling for chart fill
  },
  lightChartFill: {
    // Light mode specific styling for chart fill
  },
  timeframeSelector: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  timeframeButton: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  activeTimeframe: {
    backgroundColor: 'rgba(212, 175, 55, 0.2)',
  },
  timeframeText: {
    fontSize: 14,
    fontFamily: 'Inter-Medium',
  },
  activeTimeframeText: {
    color: '#D4AF37',
    fontFamily: 'Inter-SemiBold',
  },
});