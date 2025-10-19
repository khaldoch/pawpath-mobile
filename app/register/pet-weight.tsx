import React from 'react';
import { View, Text, TouchableOpacity, Image, ScrollView, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useRegistrationStore } from '../../store';

const WEIGHT_OPTIONS = [
  '1 - 20 KG',
  '21 - 50 KG',
  '51 - 75 KG',
  '76 - 100 KG',
  '101 - 125 KG',
  '126 - 150 KG',
  '151 - 175 KG',
  '176 - 200 KG',
];

export default function PetWeightScreen() {
  const router = useRouter();
  const { petWeightData, setPetWeightData, validatePetWeight, errors } = useRegistrationStore();

  const handleWeightSelect = (weight: string) => {
    setPetWeightData({ weight });
  };

  const handleNext = () => {
    if (validatePetWeight()) {
      router.push('/register/confirm-pet-data');
    } else {
      Alert.alert('Validation Error', errors.petWeight || 'Please select a weight range');
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#fff', overflow: 'hidden' }}>
      {/* StatusBar */}
      <View style={{ width: '100%', height: 47 }} />
      {/* Logo */}
      <View style={{ alignItems: 'center', marginBottom: 0 }}>
        <Image source={require('../../assets/logo.png')} style={{ width: 138, height: 34, resizeMode: 'contain', marginTop: 40 }} />
      </View>
      {/* Title */}
      <Text style={{ fontFamily: 'Quicksand', fontWeight: '600', fontSize: 20, color: '#3D3D3D', textAlign: 'center', marginTop: 32, marginBottom: 32 }}>
        What is your Pet's Weight
      </Text>
      {/* Weight Options */}
      <ScrollView contentContainerStyle={{ alignItems: 'center', marginTop: 24, paddingBottom: 140 }} showsVerticalScrollIndicator={false}>
        {WEIGHT_OPTIONS.map((option, idx) => {
          const isSelected = option === petWeightData.weight;
          return (
            <TouchableOpacity
              key={option}
              onPress={() => handleWeightSelect(option)}
              activeOpacity={0.85}
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
                width: 350,
                height: 44,
                paddingVertical: 12,
                paddingHorizontal: 16,
                marginBottom: 12,
                borderRadius: 8,
                borderWidth: 1,
                borderColor: isSelected ? '#FF701F' : '#DAE3E9',
                backgroundColor: isSelected ? '#FFF2EB' : '#fff',
              }}
            >
              <Text style={{ fontFamily: 'Quicksand', fontWeight: '500', fontSize: 16, color: '#000' }}>{option}</Text>
              <View style={{ width: 20, height: 20, borderRadius: 10, borderWidth: isSelected ? 2 : 1, borderColor: isSelected ? '#FF701F' : '#D0D5DD', backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' }}>
                {isSelected && (
                  <View style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: '#FF701F', borderWidth: 2, borderColor: '#FF851A' }} />
                )}
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
      {/* Bottom Bar */}
      <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, width: '100%', height: 106, flexDirection: 'column', alignItems: 'center', paddingTop: 16, gap: 20, backgroundColor: 'transparent' }}>
        <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 10, width: 350, height: 40 }}>
          <TouchableOpacity
            style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', paddingVertical: 8, paddingHorizontal: 10, gap: 18, width: 112, height: 40, backgroundColor: '#fff', borderColor: '#E5E5E5', borderWidth: 1, borderRadius: 1000 }}
            onPress={() => router.back()}
            activeOpacity={0.85}
          >
            <Text style={{ fontFamily: 'Quicksand', fontWeight: '600', fontSize: 16, lineHeight: 22, letterSpacing: -0.408, color: '#3D3D3D' }}>Back</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={{ flex: 1, height: 40, borderRadius: 1000, overflow: 'hidden', marginLeft: 10, justifyContent: 'center', alignItems: 'center', shadowColor: '#000', shadowOpacity: 0.15, shadowRadius: 4, shadowOffset: { width: 0, height: 2 } }}
            onPress={handleNext}
            activeOpacity={0.85}
          >
            <LinearGradient
              colors={["#FF701F", "#FF851A"]}
              start={{ x: 0.32, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={{ position: 'absolute', left: 0, top: 0, right: 0, bottom: 0, borderRadius: 1000 }}
            />
            <Text style={{ fontFamily: 'Quicksand', fontWeight: '600', fontSize: 16, lineHeight: 22, letterSpacing: -0.408, color: '#fff', zIndex: 1 }}>Next</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
} 