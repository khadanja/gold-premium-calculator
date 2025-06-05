import React, { useState } from 'react';
import { View, Text, StyleSheet, useColorScheme, Switch, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScrollView } from 'react-native-gesture-handler';
import { useSettings } from '@/context/SettingsContext';
import { ChevronRight } from 'lucide-react-native';

export default function SettingsScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const { settings, updateSettings } = useSettings();

  const toggleDefaultUnit = () => {
    updateSettings({
      ...settings,
      defaultUnit: settings.defaultUnit === 'g' ? 'oz' : 'g'
    });
  };

  const toggleLiveUpdates = () => {
    updateSettings({
      ...settings,
      liveUpdates: !settings.liveUpdates
    });
  };

  return (
    <SafeAreaView style={[styles.container, isDark ? styles.darkContainer : styles.lightContainer]}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, isDark ? styles.darkText : styles.lightText]}>
            Preferences
          </Text>
          
          <View style={[styles.settingItem, isDark ? styles.darkSettingItem : styles.lightSettingItem]}>
            <View style={styles.settingInfo}>
              <Text style={[styles.settingLabel, isDark ? styles.darkText : styles.lightText]}>
                Default Weight Unit
              </Text>
              <Text style={[styles.settingValue, isDark ? styles.darkSubtext : styles.lightSubtext]}>
                {settings.defaultUnit === 'g' ? 'Grams' : 'Troy Ounces'}
              </Text>
            </View>
            <Switch
              value={settings.defaultUnit === 'oz'}
              onValueChange={toggleDefaultUnit}
              trackColor={{ false: '#767577', true: '#D4AF37' }}
              thumbColor={settings.defaultUnit === 'oz' ? '#f5dd4b' : '#f4f3f4'}
            />
          </View>
          
          <View style={[styles.settingItem, isDark ? styles.darkSettingItem : styles.lightSettingItem]}>
            <View style={styles.settingInfo}>
              <Text style={[styles.settingLabel, isDark ? styles.darkText : styles.lightText]}>
                Live Price Updates
              </Text>
              <Text style={[styles.settingValue, isDark ? styles.darkSubtext : styles.lightSubtext]}>
                Automatically update spot prices
              </Text>
            </View>
            <Switch
              value={settings.liveUpdates}
              onValueChange={toggleLiveUpdates}
              trackColor={{ false: '#767577', true: '#D4AF37' }}
              thumbColor={settings.liveUpdates ? '#f5dd4b' : '#f4f3f4'}
            />
          </View>
        </View>
        
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, isDark ? styles.darkText : styles.lightText]}>
            Saved Calculations
          </Text>
          <TouchableOpacity 
            style={[styles.settingItem, isDark ? styles.darkSettingItem : styles.lightSettingItem]}
          >
            <View style={styles.settingInfo}>
              <Text style={[styles.settingLabel, isDark ? styles.darkText : styles.lightText]}>
                View History
              </Text>
              <Text style={[styles.settingValue, isDark ? styles.darkSubtext : styles.lightSubtext]}>
                {settings.savedCalculations.length} saved items
              </Text>
            </View>
            <ChevronRight size={20} color={isDark ? '#FFFFFF' : '#000000'} />
          </TouchableOpacity>
        </View>
        
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, isDark ? styles.darkText : styles.lightText]}>
            About
          </Text>
          <View style={[styles.settingItem, isDark ? styles.darkSettingItem : styles.lightSettingItem]}>
            <View style={styles.settingInfo}>
              <Text style={[styles.settingLabel, isDark ? styles.darkText : styles.lightText]}>
                Version
              </Text>
              <Text style={[styles.settingValue, isDark ? styles.darkSubtext : styles.lightSubtext]}>
                1.0.0
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  darkContainer: {
    backgroundColor: '#121212',
  },
  lightContainer: {
    backgroundColor: '#F8F8F8',
  },
  scrollView: {
    flex: 1,
    padding: 16,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    marginBottom: 16,
    fontFamily: 'Inter-SemiBold',
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderRadius: 12,
    marginBottom: 8,
  },
  darkSettingItem: {
    backgroundColor: '#1E1E1E',
  },
  lightSettingItem: {
    backgroundColor: '#FFFFFF',
  },
  settingInfo: {
    flex: 1,
  },
  settingLabel: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    marginBottom: 4,
  },
  settingValue: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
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