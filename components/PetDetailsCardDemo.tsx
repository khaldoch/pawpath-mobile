import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Text } from 'react-native';
import { PetDetailsCard } from './PetDetailsCard';

export const PetDetailsCardDemo: React.FC = () => {
  const [isCardVisible, setIsCardVisible] = useState(true);

  const mockPet = {
    name: 'Black Jack Junior',
    avatar: require('../assets/images/dog-avatar.png'), // Make sure this image exists
    battery: 80,
    lastUpdate: '12:00pm, 03/04/2024',
    location: {
      address: '10552 US-50, Dodge City, KS 67801, Etats-Unis',
    },
    online: true,
  };

  const handleCardDismiss = () => {
    console.log('Card dismissed');
    // You can add any logic here when the card is dismissed
  };

  const handleShowCard = () => {
    setIsCardVisible(true);
  };

  return (
    <View style={styles.container}>
      {/* Map background would go here */}
      <View style={styles.mapPlaceholder}>
        <Text style={styles.mapText}>Map View</Text>
      </View>

      {/* Show Card Button */}
      {!isCardVisible && (
        <TouchableOpacity style={styles.showButton} onPress={handleShowCard}>
          <Text style={styles.showButtonText}>Show Pet Details</Text>
        </TouchableOpacity>
      )}

      {/* Pet Details Card */}
      {isCardVisible && (
        <PetDetailsCard
          pet={mockPet}
          showControls={true}
          onLivePress={() => console.log('Live pressed')}
          onLightPress={() => console.log('Light pressed')}
          onSoundPress={() => console.log('Sound pressed')}
          onCardDismiss={() => setIsCardVisible(false)}
          isVisible={isCardVisible}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f0f0',
  },
  mapPlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#e0e0e0',
  },
  mapText: {
    fontSize: 18,
    color: '#666',
  },
  showButton: {
    position: 'absolute',
    bottom: 100,
    alignSelf: 'center',
    backgroundColor: '#FF701F',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 25,
  },
  showButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
}); 