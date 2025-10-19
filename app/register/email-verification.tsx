import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { StatusBarComponent } from '../../components/StatusBarComponent';
import { AuthService } from '../../api/services/authService';
import { useRegistrationStore } from '../../store';
import { useUserStore } from '../../store/userStore';

export default function EmailVerificationScreen() {
  const [verificationCode, setVerificationCode] = useState(['', '', '', '', '', '']);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const inputRefs = useRef<TextInput[]>([]);
  const router = useRouter();
  const { signupData } = useRegistrationStore();
  const params = useLocalSearchParams();
  const [isSendingRegistration, setIsSendingRegistration] = useState(false);
  
  // Get email from route params (for login flow) or registration store (for signup flow)
  const email = (params.email as string) || signupData.email;
  // Get password from params (login flow) or registration store (signup flow)
  const passwordFromParams = (params.password as string) || '';
  const password = passwordFromParams || signupData.password || '';
  
  // Check if this is from login flow (email from params) or registration flow (email from store)
  const isFromLoginFlow = !!(params.email as string);
  const shouldAutoRegister = !!(params.autoRegister as string);

  // Auto-register on mount when coming from signup flow to avoid delay on the previous screen
  useEffect(() => {
    if (isFromLoginFlow) return;
    if (!shouldAutoRegister) return;
    if (!signupData?.email || !signupData?.password || !signupData?.firstName || !signupData?.lastName) return;

    let isCancelled = false;
    setIsSendingRegistration(true);
    (async () => {
      try {
        const response = await AuthService.register({
          email: signupData.email!,
          password: signupData.password!,
          firstName: signupData.firstName!,
          lastName: signupData.lastName!,
        });
        if (!isCancelled) {
          if (response.data) {
            Alert.alert('Check your email', `We sent a verification code to ${signupData.email}.`);
          } else {
            Alert.alert('Registration Error', response.error || 'An error occurred during registration');
          }
        }
      } catch (error: any) {
        if (!isCancelled) {
          const message = error?.error || error?.message || 'An unexpected error occurred';
          Alert.alert('Error', message);
        }
      } finally {
        if (!isCancelled) setIsSendingRegistration(false);
      }
    })();

    return () => {
      isCancelled = true;
    };
  }, [isFromLoginFlow, shouldAutoRegister, signupData?.email, signupData?.password, signupData?.firstName, signupData?.lastName]);

  const handleCodeChange = (text: string, index: number) => {
    const newCode = [...verificationCode];
    newCode[index] = text;
    setVerificationCode(newCode);

    // Auto-focus next input
    if (text && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    // Handle backspace to go to previous input
    if (e.nativeEvent.key === 'Backspace' && !verificationCode[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerifyCode = async () => {
    const code = verificationCode.join('');
    console.log('Verification code array:', verificationCode);
    console.log('Joined verification code:', code);
    console.log('Code length:', code.length);
    console.log('Email:', email);
    
    if (code.length === 6 && email) {
      setIsVerifying(true);
      
      try {
        console.log('Sending verification request with:', { email, verificationCode: code });
        const response = await AuthService.verifyEmail({ email, verificationCode: code });
        console.log('Verification response:', response);
        
        if (response.data) {
          setIsVerified(true);
          
          // Show success message
          Alert.alert(
            'Email Verified!',
            'Your email has been successfully verified.',
            [
              {
                text: 'Continue',
                onPress: async () => {
                  // Navigate based on flow: device setup for registration, login for login flow
                  // After successful verification, automatically login (for both flows)
                  try {
                    console.log('Auto-login after email verification for:', email);
                    const loginResponse = await AuthService.login({ 
                      email: email, 
                      password: password,
                    });

                    if (loginResponse.data) {
                      // Persist auth for the app session
                      useUserStore.getState().addAuth({
                        token: loginResponse.data.token,
                        expires_in: loginResponse.data.expires_in,
                      });
                      // Debug: show what we stored
                      const savedAuth = useUserStore.getState().getAuth();
                      console.log('Auth saved to store:', savedAuth);
                      // After verification, regardless of origin, go to device setup
                      router.push('/register/device-setup');
                    } else {
                      console.log('Auto-login failed:', loginResponse.error);
                      Alert.alert(
                        'Login Required',
                        'Please log in to continue.',
                        [
                          {
                            text: 'Go to Login',
                            onPress: () => router.push('/login')
                          }
                        ]
                      );
                    }
                  } catch (error) {
                    console.error('Auto-login error:', error);
                    Alert.alert(
                      'Login Required',
                      'Please log in to continue.',
                      [
                        {
                          text: 'Go to Login',
                          onPress: () => router.push('/login')
                        }
                      ]
                    );
                  }
                }
              }
            ]
          );
        } else {
          console.log('Verification failed with error:', response.error);
          Alert.alert(
            'Verification Failed',
            response.error || 'Invalid verification code. Please try again.'
          );
        }
      } catch (error: any) {
        console.error('Verification error:', error);
        Alert.alert(
          'Error',
          'An error occurred during verification. Please try again.'
        );
      } finally {
        setIsVerifying(false);
      }
    } else {
      console.log('Code validation failed:', { codeLength: code.length, hasEmail: !!email });
    }
  };

  const handleResendCode = async () => {
    if (!email) {
      Alert.alert('Error', 'Email not found. Please go back and try again.');
      return;
    }

    setIsResending(true);
    
    try {
      const response = await AuthService.resendVerification(email);
      
      if (response.data) {
        Alert.alert(
          'Code Resent',
          'A new verification code has been sent to your email address.',
          [{ text: 'OK' }]
        );
      } else {
        Alert.alert(
          'Error',
          response.error || 'Failed to resend verification code. Please try again.'
        );
      }
    } catch (error: any) {
      Alert.alert(
        'Error',
        'An unexpected error occurred while resending the code. Please try again.'
      );
    } finally {
      setIsResending(false);
    }
  };

  const isCodeComplete = verificationCode.every(digit => digit !== '');

  return (
    <SafeAreaView style={styles.container}>
      <StatusBarComponent />
      <KeyboardAvoidingView 
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={styles.content}>
          {/* Back Button for Login Flow */}
          {isFromLoginFlow && (
            <TouchableOpacity 
              style={styles.backButton}
              onPress={() => router.push('/login')}
            >
              <Text style={styles.backButtonText}>← Back to Login</Text>
            </TouchableOpacity>
          )}
          
          {/* Logo */}
          <View style={styles.logoContainer}>
            <Text style={styles.logo}>PawPath</Text>
          </View>

          {/* Title and Description */}
          <View style={styles.titleContainer}>
            <Text style={styles.title}>Verify your email</Text>
            <Text style={styles.subtitle}>
              Enter the 6-digit code sent to {email}
            </Text>
          </View>

          {/* Verification Code Input - Centered */}
          <View style={styles.codeContainer}>
            <Text style={styles.codeLabel}>Verification Code</Text>
            <View style={styles.codeInputContainer}>
              {verificationCode.map((digit, index) => (
                <TextInput
                  key={index}
                  ref={(ref) => {
                    if (ref) inputRefs.current[index] = ref;
                  }}
                  style={styles.codeInput}
                  value={digit}
                  onChangeText={(text) => handleCodeChange(text, index)}
                  onKeyPress={(e) => handleKeyPress(e, index)}
                  keyboardType="numeric"
                  maxLength={1}
                  textAlign="center"
                  placeholder="•"
                  placeholderTextColor="#9B9B9B"
                  editable={!isVerifying && !isSendingRegistration}
                />
              ))}
            </View>
            <Text style={styles.codeHint}>
              {isSendingRegistration ? 'Sending verification email…' : 'Enter the 6-digit code from your email'}
            </Text>
          </View>

          {/* Spacer to push buttons to bottom */}
          <View style={styles.spacer} />

          {/* Bottom Section */}
          <View style={styles.bottomSection}>
            {/* Verify Button */}
            <TouchableOpacity
              style={[
                styles.verifyButton, 
                (!isCodeComplete || isVerifying) && styles.verifyButtonDisabled
              ]}
              onPress={handleVerifyCode}
              disabled={!isCodeComplete || isVerifying}
            >
              <Text style={styles.verifyButtonText}>
                {isSendingRegistration ? 'Please wait…' : isVerifying ? 'Verifying...' : 'Verify Code'}
              </Text>
            </TouchableOpacity>

            {/* Resend Code Option */}
            <TouchableOpacity 
              style={styles.resendContainer} 
              onPress={handleResendCode}
              disabled={isVerifying || isResending || isSendingRegistration}
            >
              <Text style={styles.resendText}>Didn't receive the code? </Text>
              <Text style={[
                styles.resendLink,
                (isVerifying || isResending || isSendingRegistration) && styles.resendLinkDisabled
              ]}>
                {isResending || isSendingRegistration ? 'Sending...' : 'Resend'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  keyboardView: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 40,
    alignItems: 'center',
  },
  logoContainer: {
    marginBottom: 40,
  },
  logo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FF701F',
  },
  titleContainer: {
    alignItems: 'center',
    marginBottom: 60,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#3D3D3D',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#676767',
    textAlign: 'center',
    lineHeight: 22,
  },
  codeContainer: {
    width: '100%',
    alignItems: 'center',
  },
  codeLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#3D3D3D',
    marginBottom: 20,
  },
  codeInputContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
    marginBottom: 12,
  },
  codeInput: {
    width: 50,
    height: 60,
    borderWidth: 2,
    borderColor: '#E5E5E5',
    borderRadius: 12,
    fontSize: 24,
    fontWeight: '600',
    color: '#3D3D3D',
    backgroundColor: '#fff',
  },
  codeHint: {
    fontSize: 14,
    color: '#9B9B9B',
    textAlign: 'center',
  },
  spacer: {
    flex: 1,
  },
  bottomSection: {
    width: '100%',
    paddingBottom: 40,
  },
  verifyButton: {
    width: '100%',
    height: 52,
    backgroundColor: '#FF701F',
    borderRadius: 26,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  verifyButtonDisabled: {
    backgroundColor: '#E5E5E5',
  },
  verifyButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  resendContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  resendText: {
    fontSize: 14,
    color: '#676767',
  },
  resendLink: {
    fontSize: 14,
    color: '#FF701F',
    fontWeight: '600',
  },
  resendLinkDisabled: {
    fontSize: 14,
    color: '#9B9B9B',
    fontWeight: '600',
  },
  backButton: {
    alignSelf: 'flex-start',
    marginBottom: 20,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  backButtonText: {
    fontSize: 16,
    color: '#FF701F',
    fontWeight: '600',
  },
});