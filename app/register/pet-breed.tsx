import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image, useWindowDimensions, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useRegistrationStore } from '../../store';
import { useQuery } from '@tanstack/react-query';
import PetService from '../../api/services/petService';

const BREEDS = [
  'Old English Sheepdog', 'Siberian Husky',
  'Beagle', 'German Shorthaired Pointer',
  'Alaskan Malamute', 'Jack Russell Terrier',
  'Miniature Schnauzer', 'Chihuahua',
  'Dachshund', 'Bulldog', 'Beagle', 'Boxer',
  'American Staffordshire Terrier', 'Pomeranian',
  'Saint Bernard', 'Irish Setter',
  'Shiba Inu', 'Other Breed',
];

export default function PetBreedScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const { petBreedData, setPetBreedData, validatePetBreed, errors, petTypeData } = useRegistrationStore();

  const petType = petTypeData?.petType || 'dog';
  const { data: breedsResponse, isLoading, error } = useQuery({
    queryKey: ['breeds', petType],
    queryFn: () => PetService.getBreeds(petType.toUpperCase()),
    staleTime: 5 * 60 * 1000,
  });

  const fetchedBreeds = breedsResponse?.data || [];
  const combinedBreeds = fetchedBreeds.length > 0 ? fetchedBreeds : BREEDS;
  const uniqueBreeds = Array.from(new Set(combinedBreeds));
  const screenWidth = Math.min(width, 390);

  const handleBreedSelect = (breed: string) => {
    setPetBreedData({ breed });
  };

  const handleNext = () => {
    if (validatePetBreed()) {
      router.push('/register/pet-date-of-birth');
    } else {
      Alert.alert('Validation Error', errors.petBreed || 'Please select a breed');
    }
  };

  const renderBreedChip = (breed: string, index: number) => {
    const isSelected = breed === petBreedData.breed;
    
    return (
      <TouchableOpacity
        key={`${breed}-${index}`}
        style={[
          styles.breedChip,
          isSelected && styles.selectedChip
        ]}
        onPress={() => handleBreedSelect(breed)}
        activeOpacity={0.85}
      >
        <Text style={[
          styles.breedText,
          isSelected && styles.selectedText
        ]}>
          {breed}
        </Text>
        {isSelected && (
          <Image 
            source={require('../../assets/register/checkGender.png')} 
            style={styles.checkIcon}
          />
        )}
      </TouchableOpacity>
    );
  };

  return (
    <View style={[styles.container, { width: screenWidth }]}>
      {/* StatusBar */}
      <View style={styles.statusBar} />
      
      {/* Logo */}
      <View style={styles.logoContainer}>
        <Image 
          source={require('../../assets/logo.png')} 
          style={styles.logo}
        />
      </View>

      {/* Title */}
      <Text style={styles.title}>What is your Pet's Breed</Text>
      
      {/* Breeds Grid */}
      <ScrollView 
        style={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.breedsContainer}
      >
        {isLoading && (
          <Text style={{ textAlign: 'center', fontFamily: 'Quicksand', color: '#3D3D3D', marginVertical: 12 }}>Loading breeds...</Text>
        )}
        {error && (
          <Text style={{ textAlign: 'center', fontFamily: 'Quicksand', color: '#cc0000', marginVertical: 12 }}>Failed to load breeds. Showing defaults.</Text>
        )}
        <View style={styles.breedsGrid}>
          {uniqueBreeds.map((breed: string, index: number) => renderBreedChip(breed, index))}
        </View>
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.navigationContainer}>
        <TouchableOpacity 
          style={styles.backButton} 
          onPress={() => router.back()}
          activeOpacity={0.85}
        >
          <Text style={styles.backButtonText}>Back</Text>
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
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 30,
    alignSelf: 'center',
    overflow: 'hidden',
  },
  statusBar: {
    height: 47,
  },
  logoContainer: {
    alignItems: 'center',
    marginTop: 30,
  },
  logo: {
    width: 138,
    height: 34,
    resizeMode: 'contain',
  },
  title: {
    fontSize: 20,
    fontFamily: 'Quicksand',
    fontWeight: '600',
    color: '#3D3D3D',
    textAlign: 'center',
    marginTop: 33,
    marginHorizontal: 20,
    lineHeight: 32,
    letterSpacing: -0.408,
  },
  scrollContainer: {
    flex: 1,
    marginTop: 20,
    paddingHorizontal: 20,
  },
  breedsContainer: {
    paddingBottom: 20,
  },
  breedsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
  },
  breedChip: {
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginRight: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
    alignSelf: 'flex-start',
    flexShrink: 0,
  },
  selectedChip: {
    backgroundColor: '#FAFAFA',
    borderColor: '#FF5B00',
    borderWidth: 2,
  },
  breedText: {
    fontSize: 13,
    fontFamily: 'Quicksand',
    fontWeight: '500',
    color: 'black',
    textAlign: 'center',
  },
  selectedText: {
    color: '#3D3D3D',
  },
  checkIcon: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
    marginLeft: 8,
  },
  navigationContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 30,
    gap: 10,
  },
  backButton: {
    backgroundColor: '#fff',
    borderColor: '#E5E5E5',
    borderWidth: 1,
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 20,
    height: 40,
    width: 112,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backButtonText: {
    fontSize: 16,
    fontFamily: 'Quicksand',
    fontWeight: '600',
    color: '#3D3D3D',
  },
  homeIndicator: {
    width: 135,
    height: 5,
    backgroundColor: '#4F4F4F',
    borderRadius: 100,
    alignSelf: 'center',
    marginTop: 16,
    marginBottom: 16,
  },
});