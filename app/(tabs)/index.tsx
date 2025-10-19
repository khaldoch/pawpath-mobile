import React, { useRef, useMemo, useState } from 'react';
import { View, Text, StyleSheet, StatusBar, TouchableOpacity } from 'react-native';
import BottomSheet from '@gorhom/bottom-sheet';
import MapView, { Marker } from 'react-native-maps';
import { PetDetailsCard } from '../../components/PetDetailsCard';
import { PetMapMarker } from '../../components/PetMapMarker';
// Alternative: import { ExpoMapsView } from '../../components/ExpoMapsView';

// dock position
const PET = {
  name: 'Black Jack Junior',
  avatar: require('../../assets/register/dog.png'),
  online: true,
  battery: 80,
  lastUpdate: '12:00pm, 03/04/2024',
  location: {
    address: '10552 US-50, Dodge City, KS 67801, Etats-Unis',
    latitude: 40.726, // Example: Washington Square Park
    longitude: -73.997,
  },
};

export default function HomeScreen() {
  const bottomSheetRef = useRef<BottomSheet>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isCardVisible, setIsCardVisible] = useState(true);
  
  // Snap points: 20% (minimal), 45% (half), 75% (full details) - leaving space for nav bar
  const snapPoints = useMemo(() => ['20%', '45%', '75%'], []);

  const handleLivePress = () => {
    console.log('Live button pressed');
    // Add live tracking functionality
  };

  const handleLightPress = () => {
    console.log('Light button pressed');
    // Add light control functionality
  };

  const handleSoundPress = () => {
    console.log('Sound button pressed');
    // Add sound control functionality
  };

  const handleSheetChange = (index: number) => {
    setCurrentIndex(index);
    console.log('Bottom sheet index changed to:', index);
  };

  const handleCardDismiss = () => {
    console.log('Card dismissed');
    setIsCardVisible(false);
    // You can add any logic here when the card is dismissed
  };

  const handleShowCard = () => {
    setIsCardVisible(true);
    bottomSheetRef.current?.snapToIndex(0);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      
      {/* Map Section */}
      <View style={styles.mapContainer}>
        {/* Option 1: Using react-native-maps (Current Implementation) */}
        <MapView
          style={styles.map}
          initialRegion={{
            latitude: PET.location.latitude,
            longitude: PET.location.longitude,
            latitudeDelta: 0.01,
            longitudeDelta: 0.01,
          }}
          showsUserLocation={true}
          showsMyLocationButton={true}
          showsCompass={true}
          showsScale={true}
          mapType="standard"
        >
          <Marker
            coordinate={{
              latitude: PET.location.latitude,
              longitude: PET.location.longitude,
            }}
            title={PET.name}
            description={PET.location.address}
          >
            <PetMapMarker 
              petAvatar={PET.avatar}
              size="medium"
              isOnline={PET.online}
            />
          </Marker>
        </MapView>

        {/* Option 2: Using expo-maps (Alternative Implementation)
        <ExpoMapsView pet={PET} />
        */}
      </View>

      {/* Draggable Bottom Sheet */}
      {isCardVisible && (
        <BottomSheet
          ref={bottomSheetRef}
          index={0}
          snapPoints={snapPoints}
          backgroundStyle={styles.bottomSheetBackground}
          handleIndicatorStyle={styles.handleIndicator}
          handleStyle={styles.handleStyle}
          enablePanDownToClose={false}
          enableOverDrag={true}
          animateOnMount={true}
          onChange={handleSheetChange}
          enableContentPanningGesture={true}
          enableHandlePanningGesture={true}
        >
          <PetDetailsCard
            pet={PET}
            showControls={true}
            onLivePress={handleLivePress}
            onLightPress={handleLightPress}
            onSoundPress={handleSoundPress}
            onCardDismiss={handleCardDismiss}
            isVisible={isCardVisible}
          />
        </BottomSheet>
      )}

      {/* Show Card Button when dismissed */}
      {!isCardVisible && (
        <View style={styles.showCardButtonContainer}>
          <TouchableOpacity style={styles.showCardButton} onPress={handleShowCard}>
            <Text style={styles.showCardButtonText}>Show Pet Details</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  mapContainer: {
    flex: 1,
    position: 'relative',
  },
  map: {
    flex: 1,
  },
  bottomSheetBackground: {
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    backgroundColor: '#f8f9fa',
  },
  handleStyle: {
    backgroundColor: '#f8f9fa',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  handleIndicator: {
    backgroundColor: '#fff',
    width: 80,
    height: 5,
    borderRadius: 100,
    marginTop: 8,
  },
  showCardButtonContainer: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    backgroundColor: '#007bff',
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 10,
    alignItems: 'center',
    zIndex: 10,
  },
  showCardButton: {
    width: '100%',
    alignItems: 'center',
  },
  showCardButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});