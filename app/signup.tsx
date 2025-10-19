import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  Platform,
  StyleSheet,
  Dimensions,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useRegistrationStore } from '../store';
import { AuthService } from '../api/services/authService';
import NameEntry from '../components/NameEntry';

const { width } = Dimensions.get('window');

export default function SignupScreen() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [showNameEntry, setShowNameEntry] = useState(true);
  const router = useRouter();
  
  const { 
    signupData, 
    setSignupData, 
    validateSignup, 
    errors 
  } = useRegistrationStore();

  const handleNameEntryNext = (firstName: any, lastName: any) => {
    setSignupData({ firstName, lastName });
    setShowNameEntry(false);
  };

  const handleSignup = async () => {
    // Debug: Log the current signup data
    console.log('Current signup data in store:', signupData);
    
    if (validateSignup()) {
      // Debug: Log the data being sent
      console.log('Signup data being sent:', {
        email: signupData.email,
        password: signupData.password ? '[HIDDEN]' : 'undefined',
        firstName: signupData.firstName,
        lastName: signupData.lastName,
      });
      
      // Inform the user immediately to avoid perceived delay
      Alert.alert(
        'Check your email',
        'We sent you a verification email. This may take a few seconds.'
      );

      try {
        const response = await AuthService.register({
          email: signupData.email || '',
          password: signupData.password || '',
          firstName: signupData.firstName || '',
          lastName: signupData.lastName || '',
        });
        if (response.data) {
          router.push({
            pathname: '/register/email-verification',
            params: {
              email: signupData.email || '',
              password: signupData.password || '',
            },
          });
        } else {
          // Show the error message from the API response
          const errorMessage = response.error || 'An error occurred during registration';
          Alert.alert('Registration Error', errorMessage);
        }
      } catch (error: any) {
        // Handle any unexpected errors
        let errorMessage = 'An unexpected error occurred';
        
        // Handle different error response formats
        if (error.error) {
          // This is our ApiResponse format where error is a string
          errorMessage = error.error;
        } else if (error.response?.data?.message) {
          // Direct API error response with message property
          errorMessage = error.response.data.message;
        } else if (error.message) {
          // Standard error object
          errorMessage = error.message;
        }
        
        Alert.alert('Error', errorMessage);
      }
    } else {
      Alert.alert('Validation Error', errors.signup || 'Please check your input');
    }
  };

  return (
    <View style={styles.root}>
      {showNameEntry ? (
        <NameEntry onNext={handleNameEntryNext} />
      ) : (
        <View style={styles.card}>
          {/* Logo and Title */}
          <View style={styles.logoRow}>
            <Image source={require('../assets/logo.png')} style={styles.logo} />
          </View>
          <View style={styles.titleBlock}>
            <Text style={styles.title}>Sign up for PawPath</Text>
            <Text style={styles.subtitle}>Lorem ipsum dolor sit amet amestetu</Text>
          </View>
          {/* Email Input */}
          <View style={styles.inputBlock}>
            <Text style={styles.inputLabel}>Email</Text>
            <View style={styles.inputWrapper}>
              <TextInput
                style={styles.input}
                placeholder="Enter your email"
                placeholderTextColor="#9B9B9B"
                value={signupData.email || ''}
                onChangeText={(text) => setSignupData({ email: text })}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>
          </View>
          {/* Password Input */}
          <View style={styles.inputBlock}>
            <Text style={styles.inputLabel}>Password</Text>
            <View style={styles.inputWrapper}>
              <TextInput
                style={[styles.input, { flex: 1 }]}
                placeholder="Enter password"
                placeholderTextColor="#9B9B9B"
                value={signupData.password || ''}
                onChangeText={(text) => setSignupData({ password: text })}
                secureTextEntry={!showPassword}
              />
              <TouchableOpacity
                onPress={() => setShowPassword((v) => !v)}
                style={styles.eyeButton}
              >
                <Image
                  source={require('../assets/eye.png')}
                  style={{ width: 20, height: 20, tintColor: '#3D3D3D' }}
                />
              </TouchableOpacity>
            </View>
          </View>
          {/* Confirm Password Input */}
          <View style={styles.inputBlock}>
            <Text style={styles.inputLabel}>Confirm Password</Text>
            <View style={styles.inputWrapper}>
              <TextInput
                style={[styles.input, { flex: 1 }]}
                placeholder="Enter confirm password"
                placeholderTextColor="#9B9B9B"
                value={signupData.confirmPassword || ''}
                onChangeText={(text) => setSignupData({ confirmPassword: text })}
                secureTextEntry={!showConfirmPassword}
              />
              <TouchableOpacity
                onPress={() => setShowConfirmPassword((v) => !v)}
                style={styles.eyeButton}
              >
                <Image
                  source={require('../assets/eye.png')}
                  style={{ width: 20, height: 20, tintColor: '#3D3D3D' }}
                />
              </TouchableOpacity>
            </View>
          </View>
          {/* Sign Up Button (Gradient) */}
          <TouchableOpacity style={styles.loginButton} onPress={handleSignup}>
            <LinearGradient
              colors={["#FF701F", "#FF851A"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.gradientButton}
            >
              <Text style={styles.loginButtonText}>Sign up</Text>
            </LinearGradient>
          </TouchableOpacity>
          {/* Divider with OR */}
          <View style={styles.dividerRow}>
            <View style={styles.divider} />
            <Text style={styles.orText}>OR</Text>
            <View style={styles.divider} />
          </View>
          {/* Google Button */}
          <TouchableOpacity style={styles.googleButton}>
            <Image source={require('../assets/google_logo.png')} style={styles.googleLogo} />
            <Text style={styles.googleButtonText}>Continue with Google</Text>
          </TouchableOpacity>
          {/* Login Row */}
          <View style={styles.signupRow}>
            <Text style={styles.signupText}>Already have an account?</Text>
            <TouchableOpacity onPress={() => router.replace('login')}>
              <Text style={styles.signupLink}>Login</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    position: 'relative',
    width: 390,
    height: 844,
    backgroundColor: '#fff',
    borderRadius: 30,
    alignItems: 'center',
    paddingTop: 77,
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
    marginBottom: 24,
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
    color: '#9B9B9B',
    backgroundColor: 'transparent',
  },
  eyeButton: {
    padding: 10,
    marginRight: 10,
  },
  loginButton: {
    width: 350,
    height: 52,
    borderRadius: 1000,
    marginBottom: 24,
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
  loginButtonText: {
    color: '#fff',
    fontFamily: 'Quicksand',
    fontWeight: '600',
    fontSize: 16,
    letterSpacing: -0.408,
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    width: 350,
    height: 20,
    marginBottom: 24,
    gap: 8,
    alignSelf: 'center',
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: '#EAECF0',
  },
  orText: {
    width: 21,
    textAlign: 'center',
    fontFamily: 'Quicksand',
    fontWeight: '600',
    fontSize: 14,
    color: '#475467',
  },
  googleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: 350,
    height: 44,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#D0D5DD',
    backgroundColor: '#fff',
    marginBottom: 24,
    shadowColor: '#101828',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  googleLogo: {
    width: 24,
    height: 24,
    marginRight: 12,
    resizeMode: 'contain',
  },
  googleButtonText: {
    fontFamily: 'Quicksand',
    fontWeight: '600',
    fontSize: 16,
    color: '#3D3D3D',
  },
  signupRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    width: 350,
    height: 20,
    gap: 4,
    marginBottom: 24,
  },
  signupText: {
    fontFamily: 'Quicksand',
    fontWeight: '500',
    fontSize: 14,
    color: '#475467',
  },
  signupLink: {
    fontFamily: 'Quicksand',
    fontWeight: '700',
    fontSize: 14,
    color: '#FF701F',
  },
}); 