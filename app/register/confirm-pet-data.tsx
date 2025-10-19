import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Image, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useRegistrationStore } from '../../store';
import PetService from '../../api/services/petService';
import StorageService from '../../api/services/storageService';
import { useMutation } from '@tanstack/react-query';

function calculateAge(dateOfBirth: Date): string {
  const today = new Date();
  const birthDate = new Date(dateOfBirth);
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  
  const months = Math.abs(monthDiff);
  return `${age} years ${months} month`;
}

export default function ConfirmPetDataScreen() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { 
    petTypeData,
    petNameData, 
    petGenderData, 
    petBreedData, 
    petDateOfBirthData, 
    petWeightData,
    petData,
    deviceLinkingData // Add this line to access deviceLinkingData
  } = useRegistrationStore();

  const createPetMutation = useMutation({
    mutationFn: PetService.createPet,
  });

  // Format the data for display
  const pet = {
    type: petTypeData.petType || 'Not specified',
    name: petNameData.petName || 'Not specified',
    gender: petGenderData.gender || 'Not specified',
    breed: petBreedData.breed || 'Not specified',
    dob: petDateOfBirthData.dateOfBirth ? petDateOfBirthData.dateOfBirth.toLocaleDateString('en-US', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    }) : 'Not specified',
    age: petDateOfBirthData.dateOfBirth ? calculateAge(petDateOfBirthData.dateOfBirth) : 'Not specified',
    weight: petWeightData.weight || 'Not specified',
    image: petData.petImage?.uri ? { uri: petData.petImage.uri } : require('../../assets/register/dog.png'),
    latitude: 33.991556,
    longitude: 8.225050,
    deviceId: deviceLinkingData.deviceId || 'Not specified' // Add deviceId to the pet object
  };

  async function uploadPetPhotoIfNeeded(localUri?: string): Promise<string | undefined> {
    if (!localUri) return undefined;
    if (localUri.startsWith('http')) return localUri;
    try {
      const response = await fetch(localUri);
      const blob = await response.blob();
      const contentType = blob.type || 'image/jpeg';
      const extension = contentType.split('/')[1] || 'jpg';
      const upload = await StorageService.uploadImage(blob, 'pet-photos');
      if (!upload.data) throw new Error(upload.error || 'Failed to upload image');
      return upload.data.file.fileUrl;
    } catch (e: any) {
      console.error('Photo upload failed:', e?.message || e);
      // Fallback placeholder to satisfy required field when upload fails
      return 'https://via.placeholder.com/300';
    }
  }

  // Format data for API call
  const formatPetDataForAPI = (photoUrl?: string) => {
    const dateOfBirth = petDateOfBirthData.dateOfBirth;
    const weightValue = petWeightData.weight;
    
    // Convert weight string to number (assuming format like "25-30 kg" or "25 kg")
    let weightNumber = 0;
    if (weightValue) {
      const weightMatch = weightValue.match(/(\d+(?:\.\d+)?)/);
      if (weightMatch) {
        weightNumber = parseFloat(weightMatch[1]);
      }
    }

    // Get pet type with proper typing
    const petType = petTypeData.petType;
    const apiPetType = petType === 'cat' ? 'CAT' : 'DOG' as 'DOG' | 'CAT';

    // Format for current API interface
    const apiData = {
      name: petNameData.petName || '',
      type: apiPetType,
      breed: petBreedData.breed || '',
      deviceId: deviceLinkingData.deviceId || '',
      birthDate: dateOfBirth ? dateOfBirth.toISOString().split('T')[0] : '', // Format as YYYY-MM-DD
      weight: weightNumber,
      color: 'Unknown', // You might want to add color field to your forms
      microchipId: undefined
    };

    // Payload matching backend contract
    const customApiData = {
      name: petNameData.petName || '',
      type: petType ? petType.toUpperCase() : 'DOG',
      breed: petBreedData.breed || '',
      gender: petGenderData.gender ? petGenderData.gender.toUpperCase() : 'MALE',
      dateOfBirth: dateOfBirth ? dateOfBirth.toISOString().split('T')[0] : '', // Format as YYYY-MM-DD
      weight: weightNumber,
      photoUrl: photoUrl || '',
      device: {
        deviceUniqueId: deviceLinkingData.deviceId || '',
        currentLocation: {
          latitude: 33.991598, // Default location or get from GPS
          longitude:  8.225031
        }
      }
    };

    return { apiData, customApiData };
  };

  const handleConfirm = async () => {
    if (isSubmitting) return;
    try {
      setIsSubmitting(true);
      // Ensure required fields
      if (!petNameData.petName || !petBreedData.breed || !petGenderData.gender || !petTypeData.petType || !petDateOfBirthData.dateOfBirth || !petWeightData.weight || !deviceLinkingData.deviceId) {
        Alert.alert('Missing data', 'Please complete all pet fields before confirming.');
        setIsSubmitting(false);
        return;
      }

      const uploadedPhotoUrl = await uploadPetPhotoIfNeeded(petData.petImage?.uri);
      const { apiData, customApiData } = formatPetDataForAPI(uploadedPhotoUrl);
      
      console.log('Current API format:', JSON.stringify(apiData, null, 2));
      console.log('Custom API format:', JSON.stringify(customApiData, null, 2));
      
      // Use React Query mutation for pet creation
      const response = await createPetMutation.mutateAsync(customApiData);
      
      if (response.error) {
        console.error('API Error:', response.error);
        Alert.alert('Error', response.error);
        setIsSubmitting(false);
        return;
      }
      
      console.log('Pet created successfully:', response.data);
      
      // Navigate to success screen
      router.push('/register/success');
    } catch (error) {
      console.error('Error creating pet:', error);
      Alert.alert('Error', 'Failed to create pet. Please try again.');
    }
    finally {
      setIsSubmitting(false);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#fff', borderRadius: 30, overflow: 'hidden' }}>
      {/* StatusBar */}
      <View style={{ width: '100%', height: 47 }} />
      {/* Logo */}
      <View style={{ alignItems: 'center', marginBottom: 0 }}>
        <Image source={require('../../assets/logo.png')} style={{ width: 138, height: 34, resizeMode: 'contain', marginTop: 30 }} />
      </View>
      {/* Title */}
      <Text style={{ fontFamily: 'Quicksand', fontWeight: '600', fontSize: 20, color: '#3D3D3D', textAlign: 'center', marginTop: 32, marginBottom: 32 }}>
        Confirmation data your pet!
      </Text>
      {/* Pet Image */}
      <View style={{ alignItems: 'center', marginBottom: 32 }}>
        <View style={{ width: 94, height: 94, borderRadius: 47, borderWidth: 3, borderColor: '#EBEBEB', backgroundColor: '#F9D48D', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
          <Image source={pet.image} style={{ width: 94, height: 94, borderRadius: 47, resizeMode: 'cover' }} />
        </View>
      </View>
      {/* Data Fields */}
      <View style={{ alignItems: 'center', gap: 12 }}>
        {/* Pet Type */}
        <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '#FCFBFA', borderRadius: 8, width: 314, height: 46, padding: 12, marginBottom: 0 }}>
          <Text style={{ flex: 1, fontFamily: 'Quicksand', fontWeight: '500', fontSize: 14, color: '#363B39' }}>Pet Type</Text>
          <Image 
            source={pet.type === 'dog' ? require('../../assets/register/dog.png') : require('../../assets/register/cat.png')} 
            style={{ width: 20, height: 20, resizeMode: 'contain', marginRight: 8 }} 
          />
          <Text style={{ fontFamily: 'Quicksand', fontWeight: '600', fontSize: 16, color: '#363B39', textAlign: 'center' }}>
            {pet.type.charAt(0).toUpperCase() + pet.type.slice(1)}
          </Text>
        </View>
        {/* Name */}
        <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '#FCFBFA', borderRadius: 8, width: 314, height: 46, padding: 12, marginBottom: 0 }}>
          <Text style={{ flex: 1, fontFamily: 'Quicksand', fontWeight: '500', fontSize: 14, color: '#363B39' }}>Name</Text>
          <Text style={{ fontFamily: 'Quicksand', fontWeight: '600', fontSize: 16, color: '#363B39', textAlign: 'center' }}>{pet.name}</Text>
        </View>
        {/* Gender */}
        <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '#FCFBFA', borderRadius: 8, width: 314, height: 46, padding: 12, marginBottom: 0 }}>
          <Text style={{ flex: 1, fontFamily: 'Quicksand', fontWeight: '500', fontSize: 14, color: '#363B39' }}>Sexe</Text>
          <Image source={pet.gender === 'male' ? require('../../assets/register/male.png') : require('../../assets/register/female.png')} style={{ width: 20, height: 20, resizeMode: 'contain', marginRight: 8, tintColor: pet.gender === 'male' ? '#EA4480' : '#363B39' }} />
          <Text style={{ fontFamily: 'Quicksand', fontWeight: '600', fontSize: 16, color: '#363B39', textAlign: 'center' }}>{pet.gender.charAt(0).toUpperCase() + pet.gender.slice(1)}</Text>
        </View>
        {/* Breed */}
        <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '#FCFBFA', borderRadius: 8, width: 314, height: 46, padding: 12, marginBottom: 0 }}>
          <Text style={{ flex: 1, fontFamily: 'Quicksand', fontWeight: '500', fontSize: 14, color: '#363B39' }}>Breed</Text>
          <Text style={{ fontFamily: 'Quicksand', fontWeight: '600', fontSize: 16, color: '#363B39', textAlign: 'center' }}>{pet.breed}</Text>
        </View>
        {/* Date of Birth */}
        <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '#FCFBFA', borderRadius: 8, width: 314, height: 46, padding: 12, marginBottom: 0 }}>
          <Text style={{ flex: 1, fontFamily: 'Quicksand', fontWeight: '500', fontSize: 14, color: '#363B39' }}>Date of Birth</Text>
          <Text style={{ fontFamily: 'Quicksand', fontWeight: '600', fontSize: 16, color: '#363B39', textAlign: 'center' }}>{pet.dob}</Text>
        </View>
        {/* Age */}
        <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '#FCFBFA', borderRadius: 8, width: 314, height: 46, padding: 12, marginBottom: 0 }}>
          <Text style={{ flex: 1, fontFamily: 'Quicksand', fontWeight: '500', fontSize: 14, color: '#363B39' }}>Age</Text>
          <Text style={{ fontFamily: 'Quicksand', fontWeight: '600', fontSize: 16, color: '#363B39', textAlign: 'center' }}>{pet.age}</Text>
        </View>
        {/* Weight */}
        <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '#FCFBFA', borderRadius: 8, width: 314, height: 46, padding: 12, marginBottom: 0 }}>
          <Text style={{ flex: 1, fontFamily: 'Quicksand', fontWeight: '500', fontSize: 14, color: '#363B39' }}>Weight</Text>
          <Text style={{ fontFamily: 'Quicksand', fontWeight: '600', fontSize: 16, color: '#363B39', textAlign: 'center' }}>{pet.weight}</Text>
        </View>
      </View>
      {/* Bottom Bar */}
      <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, width: '100%', height: 90, flexDirection: 'column', alignItems: 'center', paddingTop: 16, gap: 20, backgroundColor: 'transparent' }}>
        <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 10, width: 350, height: 40 }}>
          <TouchableOpacity
            style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', paddingVertical: 8, paddingHorizontal: 10, gap: 18, width: 112, height: 40, backgroundColor: '#fff', borderColor: '#E5E5E5', borderWidth: 1, borderRadius: 1000 }}
            onPress={() => router.back()}
            activeOpacity={0.85}
          >
            <Text style={{ fontFamily: 'Quicksand', fontWeight: '600', fontSize: 16, lineHeight: 22, letterSpacing: -0.408, color: '#3D3D3D' }}>Edit</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={{ flex: 1, height: 40, borderRadius: 1000, overflow: 'hidden', marginLeft: 10, justifyContent: 'center', alignItems: 'center', shadowColor: '#000', shadowOpacity: 0.15, shadowRadius: 4, shadowOffset: { width: 0, height: 2 } }}
            onPress={handleConfirm}
            activeOpacity={0.85}
          >
            <LinearGradient
              colors={["#FF701F", "#FF851A"]}
              start={{ x: 0.32, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={{ position: 'absolute', left: 0, top: 0, right: 0, bottom: 0, borderRadius: 1000 }}
            />
            <Text style={{ fontFamily: 'Quicksand', fontWeight: '600', fontSize: 16, lineHeight: 22, letterSpacing: -0.408, color: '#fff', zIndex: 1 }}>Confirm</Text>
          </TouchableOpacity>
        </View>
        {/* iPhone Indicator */}
        <View style={{ width: 135, height: 5, backgroundColor: '#4F4F4F', borderRadius: 100, alignSelf: 'center', marginTop: 16 }} />
      </View>
    </View>
  );
} 