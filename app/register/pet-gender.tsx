import { View, Text, TouchableOpacity, Image, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { useRegistrationStore } from '../../store';

const GENDERS = [
  {
    key: 'male',
    label: 'Male',
    image: require('../../assets/register/male.png'),
  },
  {
    key: 'female',
    label: 'Female',
    image: require('../../assets/register/female.png'),
  },
];

export default function PetGenderScreen() {
  const router = useRouter();
  const { petGenderData, setPetGenderData, validatePetGender, errors } = useRegistrationStore();

  const handleGenderSelect = (gender: 'male' | 'female') => {
    setPetGenderData({ gender });
  };

  const handleNext = () => {
    if (validatePetGender()) {
      router.push("/register/pet-breed");
    } else {
      Alert.alert('Validation Error', errors.petGender || 'Please select your pet\'s gender');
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
        <Text style={{ fontFamily: 'Quicksand', fontWeight: '600', fontSize: 20, color: '#3D3D3D', textAlign: 'center', marginTop: 32, marginBottom: 32 }}>
          What is your Pet's sexe
        </Text>
        {/* Gender Cards */}
        <View style={{ width: 350, gap: 20 }}>
          {GENDERS.map((gender) => {
            const isActive = petGenderData.gender === gender.key;
            return (
              <TouchableOpacity
                key={gender.key}
                onPress={() => handleGenderSelect(gender.key as 'male' | 'female')}
                activeOpacity={0.85}
                style={{
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 350,
                  height: 120,
                  backgroundColor: '#fff',
                  borderRadius: 16,
                  borderWidth: isActive ? 2 : 1,
                  borderColor: isActive ? '#FF701F' : '#E5E5E5',
                  marginBottom: 12,
                  position: 'relative',
                }}
              >
                <View style={{ width: 60, height: 60, borderRadius: 30, backgroundColor: isActive ? '#FF701F' : '#F6F6F6', alignItems: 'center', justifyContent: 'center', marginBottom: 8 }}>
                  <Image source={gender.image} style={{ width: 32, height: 32, resizeMode: 'contain', tintColor: isActive ? '#fff' : '#3D3D3D' }} />
                </View>
                <Text style={{ fontFamily: 'Quicksand', fontWeight: '500', fontSize: 16, color: '#3D3D3D', marginTop: 0 }}>{gender.label}</Text>
                {isActive && (
                  <Image source={require('../../assets/register/checkGender.png')} style={{ position: 'absolute', top: 12, right: 12, width: 24, height: 24, resizeMode: 'contain' }} />
                )}
              </TouchableOpacity>
            );
          })}
        </View>
        {/* Bottom Bar with Back and Next */}
        <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, width: 390, height: 106, alignItems: 'center', justifyContent: 'center', paddingTop: 16, paddingBottom: 0, flexDirection: 'row', gap: 20 }}>
          <TouchableOpacity
            style={{ width: 112, height: 40, backgroundColor: '#fff', borderColor: '#E5E5E5', borderWidth: 1, borderRadius: 1000, justifyContent: 'center', alignItems: 'center', marginRight: 18 }}
            onPress={() => router.back()}
            activeOpacity={0.85}
          >
            <Text style={{ color: '#3D3D3D', fontFamily: 'Quicksand', fontWeight: '600', fontSize: 16, letterSpacing: -0.408 }}>Back</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={{ width: 228, height: 40, backgroundColor: '#FF701F', borderRadius: 1000, justifyContent: 'center', alignItems: 'center' }}
            onPress={handleNext}
            activeOpacity={0.85}
          >
            <Text style={{ color: '#fff', fontFamily: 'Quicksand', fontWeight: '600', fontSize: 16, letterSpacing: -0.408 }}>Next</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
} 