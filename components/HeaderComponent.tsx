import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { ArrowLeft } from 'lucide-react-native';
import { useRouter } from 'expo-router';

interface HeaderComponentProps {
  title: string;
  showBack?: boolean;
}

export const HeaderComponent: React.FC<HeaderComponentProps> = ({ 
  title, 
  showBack = true 
}) => {
  const router = useRouter();

  const handleBack = () => {
    router.back();
  };

  return (
    <View style={styles.header}>
      {showBack && (
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <ArrowLeft size={20} color="#000" />
        </TouchableOpacity>
      )}
      <Text style={[styles.headerTitle, !showBack && styles.centeredTitle]}>
        {title}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ff5b00',
    marginHorizontal: 20,
    marginVertical: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 50,
    gap: 60,
  },
  backButton: {
    backgroundColor: '#fff',
    padding: 8,
    borderRadius: 50,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  headerTitle: {
    fontSize: 16,
    fontFamily: 'RocknRoll-One',
    fontWeight: '400',
    color: '#fff',
    textAlign: 'center',
  },
  centeredTitle: {
    flex: 1,
    textAlign: 'center',
  },
});