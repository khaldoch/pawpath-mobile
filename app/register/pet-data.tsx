import { View, Text, Image, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import { useRegistrationStore } from '../../store';

export default function PetDataScreen() {
  const router = useRouter();
  const { petData, setPetData, validatePetData, errors } = useRegistrationStore();

  async function pickImage() {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });
    if (!result.canceled && result.assets && result.assets.length > 0) {
      setPetData({ petImage: { uri: result.assets[0].uri } });
    }
  }

  const handleNext = () => {
    if (validatePetData()) {
      router.push('/register/pet-data-name');
    } else {
      Alert.alert('Validation Error', errors.petData || 'Please select a pet image');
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
        {/* Pet Image (bigDog.png) with picker */}
        <TouchableOpacity
          style={{ width: 316, height: 316, alignItems: 'center', justifyContent: 'center', borderRadius: 158, borderWidth: 4, borderColor: '#EBEBEB', overflow: 'hidden', alignSelf: 'center', backgroundColor: '#F9D48D' }}
          onPress={pickImage}
          activeOpacity={0.85}
        >
          <Image 
            source={petData.petImage?.uri ? { uri: petData.petImage.uri } : require('../../assets/register/bigDog.png')} 
            style={{ width: 316, height: 316, resizeMode: 'cover' }} 
          />
        </TouchableOpacity>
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