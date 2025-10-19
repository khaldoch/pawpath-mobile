import { View, Text, Image, TextInput, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { useRegistrationStore } from '../../store';

export default function PetDataNameScreen() {
  const router = useRouter();
  const { petNameData, setPetNameData, validatePetName, errors } = useRegistrationStore();

  const handleNext = () => {
    if (validatePetName()) {
      router.push('/register/pet-gender');
    } else {
      Alert.alert('Validation Error', errors.petName || 'Please enter your pet\'s name');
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
          Tell us more about your pet!
        </Text>
        {/* Pet Image */}
        <View style={{ width: 200, height: 200, alignItems: 'center', justifyContent: 'center', borderRadius: 100, borderWidth: 4, borderColor: '#EBEBEB', overflow: 'hidden', alignSelf: 'center', backgroundColor: '#F9D48D', marginBottom: 32 }}>
          <Image source={require('../../assets/register/bigDog2.png')} style={{ width: 200, height: 200, resizeMode: 'cover' }} />
        </View>
        {/* Name Input Card */}
        <View style={{ width: 350, backgroundColor: '#fff', borderRadius: 8, alignItems: 'center', justifyContent: 'center', marginBottom: 0 }}>
          <Text style={{ fontFamily: 'Quicksand', fontWeight: '600', fontSize: 20, color: '#000', textAlign: 'center', marginBottom: 14 }}>
            What is Your Pet's Name
          </Text>
          <View style={{ width: 310, height: 44, borderColor: '#D0D5DD', borderWidth: 1, borderRadius: 8, backgroundColor: '#fff', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12 }}>
            <TextInput
              style={{ flex: 1, height: 44, fontFamily: 'Quicksand', fontWeight: '500', fontSize: 16, color: '#9B9B9B' }}
              placeholder="Add name"
              placeholderTextColor="#9B9B9B"
              value={petNameData.petName || ''}
              onChangeText={(text) => setPetNameData({ petName: text })}
            />
          </View>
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