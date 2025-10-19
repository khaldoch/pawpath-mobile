import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Signal, Wifi, Battery } from 'lucide-react-native';

export const StatusBarComponent: React.FC = () => {
  const currentTime = new Date().toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  return (
    <View style={styles.statusBar}>
      <Text style={styles.timeText}>{currentTime}</Text>
      <View style={styles.statusIcons}>
        <Signal size={16} color="#000" />
        <Wifi size={16} color="#000" />
        <Battery size={16} color="#000" />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  statusBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: '#fcfcfc',
  },
  timeText: {
    fontSize: 17,
    fontFamily: 'Inter-Regular',
    fontWeight: '400',
    color: '#000',
  },
  statusIcons: {
    flexDirection: 'row',
    gap: 8,
  },
});