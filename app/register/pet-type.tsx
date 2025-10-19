import { View, Text, Image, TouchableOpacity } from 'react-native';
import { useEffect, useState } from 'react';
import { useRouter } from 'expo-router';
import { useRegistrationStore } from '../../store';

const PETS = [
  {
    key: 'dog',
    label: 'I have a Dog',
    image: require('../../assets/register/dog.png'),
  },
  {
    key: 'cat',
    label: 'I have a Cat',
    image: require('../../assets/register/cat.png'),
  },
];

export default function PetTypeScreen() {
  const { petTypeData, setPetTypeData, validatePetType, errors } = useRegistrationStore();
  const [selected, setSelected] = useState<string>(petTypeData.petType ?? 'dog');
  const router = useRouter();

  // Ensure a default value exists in the global store so validation passes without toggling
  useEffect(() => {
    if (!petTypeData.petType) {
      setPetTypeData({ petType: 'dog' });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handlePetTypeSelect = (petType: string) => {
    setSelected(petType);
    setPetTypeData({ petType: petType as 'dog' | 'cat' });
  };

  const handleNext = () => {
    // Sync selected into store before validating to avoid stale value
    setPetTypeData({ petType: selected as 'dog' | 'cat' });
    if (validatePetType()) {
      router.push('/register/pet-data');
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' }}>
      <View style={{ width: 390, height: 844, overflow: 'hidden', alignItems: 'center', position: 'relative', backgroundColor: '#fff' }}>
        {/* StatusBar */}
        <View style={{ width: 390, height: 47 }} />
        {/* Logo at the top */}
        <Image source={require('../../assets/logo.png')} style={{ width: 138, height: 34, resizeMode: 'contain', marginTop: 30, marginBottom: 0 }} />
        {/* Title */}
        <Text style={{ fontFamily: 'Quicksand', fontWeight: '600', fontSize: 22, color: '#3D3D3D', textAlign: 'center', marginTop: 32, marginBottom: 32 }}>
          Select Your Pet's Type
        </Text>
        {/* Pet Type Cards */}
        <View style={{ width: 350, gap: 20 }}>
          {PETS.map((pet) => (
            <TouchableOpacity
              key={pet.key}
              onPress={() => handlePetTypeSelect(pet.key)}
              activeOpacity={0.85}
              style={{
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                width: 350,
                height: 120,
                backgroundColor: '#fff',
                borderRadius: 16,
                borderWidth: selected === pet.key ? 2 : 1,
                borderColor: selected === pet.key ? '#FF701F' : '#E5E5E5',
                marginBottom: 12,
                position: 'relative',
                shadowColor: '#000',
                shadowOpacity: 0.02,
                shadowRadius: 2,
              }}
            >
              <Image source={pet.image} style={{ width: 56, height: 56, borderRadius: 28, marginBottom: 8 }} />
              <Text style={{ fontFamily: 'Quicksand', fontWeight: '500', fontSize: 18, color: '#3D3D3D' }}>{pet.label}</Text>
              {selected === pet.key && (
                <View style={{ position: 'absolute', top: 12, right: 12, width: 24, height: 24, borderRadius: 12, backgroundColor: '#FF701F', alignItems: 'center', justifyContent: 'center' }}>
                  <Text style={{ color: '#fff', fontSize: 16 }}>✔</Text>
                </View>
              )}
            </TouchableOpacity>
          ))}
        </View>
        {/* Next Button */}
        <TouchableOpacity
          style={{ position: 'absolute', left: 40, right: 40, bottom: 50, width: 310, height: 40, backgroundColor: '#FF701F', borderRadius: 1000, justifyContent: 'center', alignItems: 'center' }}
          onPress={handleNext}
          activeOpacity={0.85}
        >
          <Text style={{ color: '#fff', fontFamily: 'Quicksand', fontWeight: '600', fontSize: 16, letterSpacing: -0.408 }}>Next</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
} 