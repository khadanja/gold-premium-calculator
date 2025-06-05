import React from 'react';
import { View, Text, StyleSheet, useColorScheme, Image } from 'react-native';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { ExternalLink } from 'lucide-react-native';

// Mock news data
const mockNews = [
  {
    id: 1,
    title: 'Gold prices hit new high amid global economic uncertainty',
    source: 'Financial Times',
    time: '2 hours ago',
    imageUrl: 'https://images.pexels.com/photos/106152/euro-coins-currency-money-106152.jpeg?auto=compress&cs=tinysrgb&w=300'
  },
  {
    id: 2,
    title: 'Central banks continue gold buying spree in Q3 2024',
    source: 'Reuters',
    time: '5 hours ago',
    imageUrl: 'https://images.pexels.com/photos/47344/dollar-currency-money-us-dollar-47344.jpeg?auto=compress&cs=tinysrgb&w=300'
  },
  {
    id: 3,
    title: 'How geopolitical tensions are affecting precious metal prices',
    source: 'Bloomberg',
    time: 'Yesterday',
    imageUrl: 'https://images.pexels.com/photos/163485/yen-money-japanese-163485.jpeg?auto=compress&cs=tinysrgb&w=300'
  }
];

export default function MarketNews() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  
  return (
    <View style={styles.container}>
      {mockNews.map((news, index) => (
        <TouchableOpacity 
          key={news.id}
          style={[
            styles.newsItem,
            index < mockNews.length - 1 && styles.newsItemBorder,
            isDark ? styles.darkBorder : styles.lightBorder
          ]}
        >
          <View style={styles.newsContent}>
            <Text style={[styles.newsTitle, isDark ? styles.darkText : styles.lightText]}>
              {news.title}
            </Text>
            <View style={styles.newsMetaRow}>
              <Text style={[styles.newsSource, isDark ? styles.darkSubtext : styles.lightSubtext]}>
                {news.source}
              </Text>
              <Text style={[styles.newsTime, isDark ? styles.darkSubtext : styles.lightSubtext]}>
                {news.time}
              </Text>
            </View>
          </View>
          
          <View style={styles.newsImageContainer}>
            <Image 
              source={{ uri: news.imageUrl }}
              style={styles.newsImage}
            />
            <View style={styles.externalLinkIcon}>
              <ExternalLink size={16} color="#D4AF37" />
            </View>
          </View>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 16,
    overflow: 'hidden',
  },
  newsItem: {
    flexDirection: 'row',
    padding: 16,
    borderBottomWidth: 1,
  },
  darkBorder: {
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  lightBorder: {
    borderBottomColor: 'rgba(0, 0, 0, 0.1)',
  },
  newsItemBorder: {
    // Border is applied via the border props with dark/light variants
  },
  newsContent: {
    flex: 1,
    marginRight: 12,
  },
  newsTitle: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    marginBottom: 8,
  },
  newsMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  newsSource: {
    fontSize: 12,
    fontFamily: 'Inter-Medium',
    marginRight: 8,
  },
  newsTime: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
  },
  newsImageContainer: {
    width: 80,
    height: 80,
    borderRadius: 8,
    overflow: 'hidden',
    position: 'relative',
  },
  newsImage: {
    width: '100%',
    height: '100%',
    borderRadius: 8,
  },
  externalLinkIcon: {
    position: 'absolute',
    bottom: 4,
    right: 4,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    borderRadius: 4,
    padding: 4,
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
});