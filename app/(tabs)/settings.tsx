import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Switch,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { StatusBarComponent } from '../../components/StatusBarComponent';
import { HeaderComponent } from '../../components/HeaderComponent';
import { User, Bell, Shield, CircleHelp as HelpCircle, Info, LogOut, ChevronRight, Moon, Globe, Smartphone } from 'lucide-react-native';
import { useUserStore } from '../../store/userStore';

export default function SettingsScreen() {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [autoSync, setAutoSync] = useState(true);
  const router = useRouter();

  const handleSignOut = async () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Sign Out',
          style: 'destructive',
          onPress: async () => {
            try {
              // Clear Zustand auth store
              useUserStore.getState().removeAuth();
              const cleared = useUserStore.getState().getAuth();
              console.log('Auth cleared from store:', cleared);

              // Clear all authentication tokens
              await AsyncStorage.multiRemove([
                'auth_token',
                'refresh_token',
                'user',
                // If persisted store is used elsewhere, clear its key as well
                'auth-storage',
              ]);
              console.log('AsyncStorage auth keys removed');
              
              // Navigate to login page
              router.replace('/login');
            } catch (error) {
              console.error('Error signing out:', error);
              Alert.alert('Error', 'Failed to sign out. Please try again.');
            }
          },
        },
      ]
    );
  };

  const handleShowUserStore = () => {
    const store = useUserStore.getState();
    console.log('useUserStore.getState():', { token: store.token, expires_in: store.expires_in });
    if (typeof store.getAuth === 'function') {
      console.log('useUserStore.getState().getAuth():', store.getAuth());
    }
  };

  const settingsGroups = [
    {
      title: 'Account',
      items: [
        { icon: User, label: 'Profile Settings', hasSwitch: false },
        { icon: Bell, label: 'Notifications', hasSwitch: true, value: notifications, onToggle: setNotifications },
        { icon: Moon, label: 'Dark Mode', hasSwitch: true, value: darkMode, onToggle: setDarkMode },
      ]
    },
    {
      title: 'App Settings',
      items: [
        { icon: Smartphone, label: 'Auto Sync', hasSwitch: true, value: autoSync, onToggle: setAutoSync },
        { icon: Globe, label: 'Language', hasSwitch: false, subtitle: 'English' },
        { icon: Shield, label: 'Privacy & Security', hasSwitch: false },
      ]
    },
    {
      title: 'Support',
      items: [
        { icon: HelpCircle, label: 'Help Center', hasSwitch: false },
        { icon: Info, label: 'About', hasSwitch: false, subtitle: 'Version 1.0.0' },
        { icon: Info, label: 'Show User Store (Debug)', hasSwitch: false, onPress: handleShowUserStore },
      ]
    },
    {
      title: 'Account Actions',
      items: [
        { icon: Smartphone, label: 'add pet', hasSwitch: false, onPress: () => router.push('/register/device-linking') },
        { icon: LogOut, label: 'Sign Out', hasSwitch: false, isDestructive: true, onPress: handleSignOut },
      ]
    }
  ];

  const renderSettingItem = (item: any, index: number) => (
    <TouchableOpacity 
      key={index} 
      style={styles.settingItem}
      onPress={item.onPress}
    >
      <View style={styles.settingLeft}>
        <View style={[
          styles.settingIcon,
          item.isDestructive && styles.destructiveIcon
        ]}>
          <item.icon 
            size={20} 
            color={item.isDestructive ? '#E91E63' : '#666'} 
          />
        </View>
        <View style={styles.settingContent}>
          <Text style={[
            styles.settingLabel,
            item.isDestructive && styles.destructiveText
          ]}>
            {item.label}
          </Text>
          {item.subtitle && (
            <Text style={styles.settingSubtitle}>{item.subtitle}</Text>
          )}
        </View>
      </View>
      
      <View style={styles.settingRight}>
        {item.hasSwitch ? (
          <Switch
            value={item.value}
            onValueChange={item.onToggle}
            trackColor={{ false: '#ddd', true: '#ff5b00' }}
            thumbColor="#fff"
          />
        ) : (
          <ChevronRight size={20} color="#ccc" />
        )}
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBarComponent />
      <HeaderComponent title="Settings" showBack={false} />
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Profile Card */}
        <View style={styles.profileCard}>
          <View style={styles.profileInfo}>
            <View style={styles.avatar}>
              <User size={32} color="#ff5b00" />
            </View>
            <View style={styles.profileText}>
              <Text style={styles.profileName}>Pet Owner</Text>
              <Text style={styles.profileEmail}>owner@petapp.com</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.editProfileButton}>
            <Text style={styles.editProfileText}>Edit</Text>
          </TouchableOpacity>
        </View>

        {/* Settings Groups */}
        {settingsGroups.map((group, groupIndex) => (
          <View key={groupIndex} style={styles.settingsGroup}>
            <Text style={styles.groupTitle}>{group.title}</Text>
            <View style={styles.groupCard}>
              {group.items.map((item, itemIndex) => renderSettingItem(item, itemIndex))}
            </View>
          </View>
        ))}

        {/* App Info */}
        <View style={styles.appInfo}>
          <Text style={styles.appInfoText}>Pet Profile App</Text>
          <Text style={styles.appInfoSubtext}>Made with ❤️ for pet lovers</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fcfcfc',
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 20,
  },
  profileCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginVertical: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  profileInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#fff5f0',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  profileText: {
    flex: 1,
  },
  profileName: {
    fontSize: 18,
    fontFamily: 'RocknRoll-One',
    color: '#292d32',
    marginBottom: 4,
  },
  profileEmail: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#666',
  },
  editProfileButton: {
    backgroundColor: '#ff5b00',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  editProfileText: {
    fontSize: 14,
    fontFamily: 'PlusJakartaSans-SemiBold',
    color: '#fff',
  },
  settingsGroup: {
    marginBottom: 24,
  },
  groupTitle: {
    fontSize: 16,
    fontFamily: 'RocknRoll-One',
    color: '#292d32',
    marginBottom: 12,
    marginLeft: 4,
  },
  groupCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f5f5f5',
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f5f5f5',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  destructiveIcon: {
    backgroundColor: '#ffeef2',
  },
  settingContent: {
    flex: 1,
  },
  settingLabel: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    color: '#292d32',
  },
  destructiveText: {
    color: '#E91E63',
  },
  settingSubtitle: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    color: '#666',
    marginTop: 2,
  },
  settingRight: {
    marginLeft: 12,
  },
  appInfo: {
    alignItems: 'center',
    paddingVertical: 40,
    marginBottom: 100,
  },
  appInfoText: {
    fontSize: 16,
    fontFamily: 'RocknRoll-One',
    color: '#292d32',
    marginBottom: 4,
  },
  appInfoSubtext: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    color: '#666',
  },
});