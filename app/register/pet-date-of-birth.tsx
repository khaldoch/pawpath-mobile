import { View, Text, TouchableOpacity, Image, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Calendar } from 'react-native-calendars';
import { useRegistrationStore } from '../../store';

function formatDate(date: Date) {
  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
}

export default function PetDateOfBirthScreen() {
  const router = useRouter();
  const { petDateOfBirthData, setPetDateOfBirthData, validatePetDateOfBirth, errors } = useRegistrationStore();

  const handleDateSelect = (day: any) => {
    setPetDateOfBirthData({ dateOfBirth: new Date(day.dateString) });
  };

  const handleNext = () => {
    if (validatePetDateOfBirth()) {
      router.push('/register/pet-weight');
    } else {
      Alert.alert('Validation Error', errors.petDateOfBirth || 'Please select a date of birth');
    }
  };

  const currentDate = petDateOfBirthData.dateOfBirth || new Date();
  const dateString = currentDate.toISOString().split('T')[0];

  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      {/* StatusBar */}
      <View style={{ width: '100%', height: 47 }} />
      {/* Logo */}
      <View style={{ alignItems: 'center', marginBottom: 0 }}>
        <Image source={require('../../assets/logo.png')} style={{ width: 138, height: 34, resizeMode: 'contain', marginTop:30}} />
      </View>
      {/* Title */}
      <Text style={{ fontFamily: 'Quicksand', fontWeight: '600', fontSize: 20, color: '#3D3D3D', textAlign: 'center', marginTop: 32, marginBottom: 32 }}>
        What is your Pet's date of birth
      </Text>
      {/* Date Picker Card */}
      <Text style={{ fontFamily: 'Quicksand', fontWeight: '500', fontSize: 16, color: '#676767', marginTop: 32, marginLeft: 24, marginBottom: 8 }}>Select End date</Text>
      <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8, marginLeft: 24 }}>
        <Text style={{ fontFamily: 'Quicksand', fontWeight: '600', fontSize: 28, color: '#1B1B20', marginRight: 8 }}>{formatDate(currentDate)}</Text>
        <TouchableOpacity disabled>
          <Image source={require('../../assets/register/edit.png')} style={{ width: 24, height: 24, resizeMode: 'contain', opacity: 0.3 }} />
        </TouchableOpacity>
      </View>
      <View style={{ height: 1, backgroundColor: '#D0D5DD', width: '100%', marginBottom: 8 }} />
      <Calendar
        current={dateString}
        onDayPress={handleDateSelect}
        markedDates={{
          [dateString]: {
            selected: true,
            selectedColor: '#1B1B20',
            selectedTextColor: '#fff',
          },
        }}
        theme={{
          backgroundColor: '#fff',
          calendarBackground: '#fff',
          textSectionTitleColor: '#676767',
          selectedDayBackgroundColor: '#1B1B20',
          selectedDayTextColor: '#fff',
          todayTextColor: '#FF701F',
          dayTextColor: '#1B1B20',
          textDisabledColor: '#D0D5DD',
          monthTextColor: '#1B1B20',
          arrowColor: '#1B1B20',
          textDayFontFamily: 'Quicksand',
          textMonthFontFamily: 'Quicksand',
          textDayHeaderFontFamily: 'Quicksand',
          textDayFontWeight: '500',
          textMonthFontWeight: '600',
          textDayHeaderFontWeight: '500',
          textDayFontSize: 16,
          textMonthFontSize: 18,
          textDayHeaderFontSize: 14,
        }}
        style={{ width: '100%', backgroundColor: '#fff', borderRadius: 0, paddingBottom: 8, elevation: 0, shadowOpacity: 0, borderWidth: 0 }}
        hideExtraDays={false}
        firstDay={0}
      />
      {/* Bottom Bar */}
      <View style={{ width: '100%', height: 106, position: 'absolute', left: 0, right: 0, bottom: 0, flexDirection: 'column', alignItems: 'center', paddingTop: 16, gap: 20, backgroundColor: 'transparent' }}>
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