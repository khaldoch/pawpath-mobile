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
import { AuthService } from '../api/services/authService';
import { useUserStore } from '../store/userStore';

const { width } = Dimensions.get('window');

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const router = useRouter();

  const clearEmailError = () => setEmailError('');
  const clearPasswordError = () => setPasswordError('');

  const handleLogin = async () => {
    // Clear previous errors
    setEmailError('');
    setPasswordError('');
    
    if (!email || !password) {
      if (!email) setEmailError('Please enter your email');
      if (!password) setPasswordError('Please enter your password');
      return;
    }

    setIsLoading(true);
    
    try {
      console.log('Attempting login with email:', email);
      const response = await AuthService.login({ email, password });
      
      console.log('Login response:', response);
      
      if (response.data) {
        // Persist auth in Zustand store
        useUserStore.getState().addAuth({
          token: response.data.token,
          expires_in: response.data.expires_in,
        });
        // Debug: show what we stored
        const savedAuth = useUserStore.getState().getAuth();
        console.log('Auth saved to store:', savedAuth);
        // Login successful
        console.log('Login successful, navigating to tabs');
        router.push('/(tabs)');
      } else {
        // Login failed - handle different error cases
        const errorMessage = response.error || 'Login failed';
        console.log('Login failed with error:', errorMessage);
        
        // Check for email verification error - be more specific with the check
        if (errorMessage.includes('Email not verified') || 
            errorMessage.includes('verify your email') || 
            errorMessage.includes('email before logging in')) {
          
          console.log('Email not verified, navigating to verification screen with email:', email);
          
          // Show alert first
          Alert.alert(
            'Email Verification Required',
            'Your email is not verified. Please verify your email to continue.',
            [
              {
                text: 'Verify Now',
                onPress: () => {
                  router.push({
                    pathname: '/register/email-verification',
                    params: { email: email, password: password }
                  });
                }
              },
              {
                text: 'Cancel',
                style: 'cancel'
              }
            ]
          );
          
        } else if (errorMessage.includes('Invalid credentials') || 
                   errorMessage.includes('invalid') ||
                   errorMessage.includes('password')) {
          setEmailError('Invalid email or password.');
        } else {
          // Generic error handling
          setEmailError(errorMessage);
        }
      }
    } catch (error: any) {
      // Handle network errors or other unexpected errors
      console.error('Login error:', error);
      
      // Check if it's the specific email verification error from the catch block too
      if (error.error && (error.error.includes('Email not verified') || 
                         error.error.includes('verify your email'))) {
        console.log('Email not verified error caught, showing alert');
        
        Alert.alert(
          'Email Verification Required',
          'Your email is not verified. Please verify your email to continue.',
          [
            {
              text: 'Verify Now',
              onPress: () => {
                router.push({
                  pathname: '/register/email-verification',
                  params: { email: email }
                });
              }
            },
            {
              text: 'Cancel',
              style: 'cancel'
            }
          ]
        );
      } else {
        setEmailError('Network error. Please check your connection and try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={styles.root}>
      <View style={styles.card}>
        {/* Logo and Title */}
        <View style={styles.logoRow}>
          <Image source={require('../assets/logo.png')} style={styles.logo} />
        </View>
        <View style={styles.titleBlock}>
          <Text style={styles.title}>Login in to your account</Text>
          <Text style={styles.subtitle}>Welcome back! Please enter your details</Text>
        </View>

        {/* Email Input */}
        <View style={styles.inputBlock}>
          <Text style={styles.inputLabel}>Email</Text>
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.input}
              placeholder="Enter your email"
              placeholderTextColor="#9B9B9B"
              value={email}
              onChangeText={(text) => {
                setEmail(text);
                clearEmailError();
              }}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>
          {emailError ? <Text style={styles.errorText}>{emailError}</Text> : null}
          {emailError && emailError.includes('Email not verified') && (
            <TouchableOpacity 
              style={styles.verifyEmailButton}
              onPress={() => {
                router.push({
                  pathname: '/register/email-verification',
                  params: { email: email }
                });
              }}
            >
              <Text style={styles.verifyEmailButtonText}>Verify Email</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Password Input */}
        <View style={styles.inputBlock}>
          <Text style={styles.inputLabel}>Password</Text>
          <View style={styles.inputWrapper}>
            <TextInput
              style={[styles.input, { flex: 1 }]}
              placeholder="Enter password"
              placeholderTextColor="#9B9B9B"
              value={password}
              onChangeText={(text) => {
                setPassword(text);
                clearPasswordError();
              }}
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
          {passwordError ? <Text style={styles.errorText}>{passwordError}</Text> : null}
        </View>

        {/* Remember and Forgot */}
        <View style={styles.row}>
          <TouchableOpacity
            style={styles.checkboxRow}
            onPress={() => setRemember((v) => !v)}
          >
            <View style={[styles.checkbox, remember && styles.checkboxChecked]}>
              {remember && <View style={styles.checkboxDot} />}
            </View>
            <Text style={styles.checkboxLabel}>Remember for 30 days</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => {}}>
            <Text style={styles.forgot}>Forgot password</Text>
          </TouchableOpacity>
        </View>

        {/* Login Button (Gradient) */}
        <TouchableOpacity 
          style={[styles.loginButton, isLoading && styles.loginButtonDisabled]} 
          onPress={handleLogin}
          disabled={isLoading}
        >
          <LinearGradient
            colors={["#FF701F", "#FF851A"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.gradientButton}
          >
            <Text style={styles.loginButtonText}>
              {isLoading ? 'Logging in...' : 'Login'}
            </Text>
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

        {/* Sign up Row */}
        <View style={styles.signupRow}>
          <Text style={styles.signupText}>Don't have an account?</Text>
          <TouchableOpacity onPress={() => router.push('signup')}>
            <Text style={styles.signupLink}>Sign up</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Dog Image at Bottom */}
      <Image source={require('../assets/dogface.png')} style={styles.dogImage} />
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
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: 350,
    marginBottom: 20,
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  checkbox: {
    width: 16,
    height: 16,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#D0D5DD',
    backgroundColor: '#fff',
    marginRight: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxChecked: {
    borderColor: '#FF701F',
    backgroundColor: '#FF701F22',
  },
  checkboxDot: {
    width: 10,
    height: 10,
    borderRadius: 2,
    backgroundColor: '#FF701F',
  },
  checkboxLabel: {
    fontFamily: 'Quicksand',
    fontWeight: '500',
    fontSize: 14,
    color: '#344054',
  },
  forgot: {
    color: '#FF701F',
    fontFamily: 'Quicksand',
    fontWeight: '500',
    fontSize: 14,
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
  loginButtonDisabled: {
    opacity: 0.7,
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
  dogImage: {
    position: 'absolute',
    width: 430,
    height: 195.5,
    left: 0,
    bottom: -18.5,
    resizeMode: 'contain',
    zIndex: 1,
  },
  errorText: {
    color: '#FF701F',
    fontFamily: 'Quicksand',
    fontWeight: '500',
    fontSize: 12,
    marginTop: 4,
    textAlign: 'left',
    width: '100%',
    paddingHorizontal: 10,
  },
  verifyEmailButton: {
    alignSelf: 'flex-start',
    marginTop: 8,
    marginLeft: 10,
    paddingVertical: 6,
    paddingHorizontal: 12,
    backgroundColor: '#FF701F',
    borderRadius: 6,
  },
  verifyEmailButtonText: {
    color: '#fff',
    fontFamily: 'Quicksand',
    fontWeight: '600',
    fontSize: 12,
  },
});