import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

interface NameEntryProps {
  onNext: (firstName: string, lastName: string) => void;
}

const NameEntry: React.FC<NameEntryProps> = ({ onNext }) => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');

  const handleNext = () => {
    if (firstName && lastName) {
      onNext(firstName, lastName);
    } else {
      Alert.alert('Validation Error', 'Please fill in both fields');
    }
  };

  return (
    <View style={styles.card}>
      {/* Logo and Title */}
      <View style={styles.logoRow}>
        <Image source={require('../assets/logo.png')} style={styles.logo} />
      </View>
      <View style={styles.titleBlock}>
        <Text style={styles.title}>Welcome to PawPath</Text>
        <Text style={styles.subtitle}>Let's get started with your name</Text>
      </View>

      {/* First Name Input */}
      <View style={styles.inputBlock}>
        <Text style={styles.inputLabel}>First Name</Text>
        <View style={styles.inputWrapper}>
          <TextInput
            style={styles.input}
            placeholder="Enter your first name"
            placeholderTextColor="#9B9B9B"
            value={firstName}
            onChangeText={setFirstName}
            autoCapitalize="words"
          />
        </View>
      </View>

      {/* Last Name Input */}
      <View style={styles.inputBlock}>
        <Text style={styles.inputLabel}>Last Name</Text>
        <View style={styles.inputWrapper}>
          <TextInput
            style={styles.input}
            placeholder="Enter your last name"
            placeholderTextColor="#9B9B9B"
            value={lastName}
            onChangeText={setLastName}
            autoCapitalize="words"
          />
        </View>
      </View>

      {/* Next Button (Gradient) */}
      <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
        <LinearGradient
          colors={["#FF701F", "#FF851A"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.gradientButton}
        >
          <Text style={styles.nextButtonText}>Next</Text>
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    position: 'relative',
    width: 390,
    height: 844,
    backgroundColor: '#fff',
    borderRadius: 30,
    alignItems: 'center',
    paddingTop: 120,
    paddingHorizontal: 20,
    zIndex: 1,
  },
  logoRow: {
    alignItems: 'center',
    marginBottom: 12,
  },
  logo: {
    width: 138,
    height: 34,
    resizeMode: 'contain',
  },
  titleBlock: {
    width: 350,
    alignItems: 'center',
    marginBottom: 40,
  },
  title: {
    fontFamily: 'Quicksand',
    fontWeight: '700',
    fontSize: 20,
    lineHeight: 32,
    color: '#3D3D3D',
    textAlign: 'center',
    letterSpacing: -0.408,
    marginBottom: 4,
  },
  subtitle: {
    fontFamily: 'Quicksand',
    fontWeight: '500',
    fontSize: 16,
    lineHeight: 22,
    color: '#676767',
    textAlign: 'center',
    letterSpacing: -0.408,
  },
  inputBlock: {
    width: 350,
    marginBottom: 20,
  },
  inputLabel: {
    fontFamily: 'Quicksand',
    fontWeight: '500',
    fontSize: 14,
    color: '#344054',
    marginBottom: 6,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#D0D5DD',
    borderRadius: 8,
    width: 350,
    height: 44,
    paddingHorizontal: 0,
  },
  input: {
    flex: 1,
    height: 44,
    paddingHorizontal: 12,
    fontFamily: 'Quicksand',
    fontWeight: '500',
    fontSize: 16,
    color: '#3D3D3D',
    backgroundColor: 'transparent',
  },
  nextButton: {
    width: 350,
    height: 52,
    borderRadius: 1000,
    marginTop: 20,
    overflow: 'hidden',
    alignSelf: 'stretch',
  },
  gradientButton: {
    flex: 1,
    borderRadius: 1000,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    paddingHorizontal: 10,
    width: '100%',
    height: '100%',
  },
  nextButtonText: {
    color: '#fff',
    fontFamily: 'Quicksand',
    fontWeight: '600',
    fontSize: 16,
    letterSpacing: -0.408,
  },
});

export default NameEntry;