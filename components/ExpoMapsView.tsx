import React from 'react';
import { View, Platform } from 'react-native';
import { AppleMaps, GoogleMaps } from 'expo-maps';
import { PetMapMarker } from './PetMapMarker';

interface ExpoMapsViewProps {
  pet: {
    name: string;
    avatar: any;
    online: boolean;
    location: {
      latitude: number;
      longitude: number;
      address: string;
    };
  };
}

export const ExpoMapsView: React.FC<ExpoMapsViewProps> = ({ pet }) => {
  const markers = [
    {
      id: 'pet-marker',
      coordinate: {
        latitude: pet.location.latitude,
        longitude: pet.location.longitude,
      },
      children: (
        <PetMapMarker 
          petAvatar={pet.avatar}
          size="medium"
          isOnline={pet.online}
        />
      ),
    },
  ];

  if (Platform.OS === 'ios') {
    return (
      <AppleMaps.View
        style={{ flex: 1 }}
        cameraPosition={{
          coordinates: {
            latitude: pet.location.latitude,
            longitude: pet.location.longitude,
          },
          zoom: 14,
        }}
        markers={markers}
      />
    );
  } else {
    return (
      <GoogleMaps.View
        style={{ flex: 1 }}
        cameraPosition={{
          coordinates: {
            latitude: pet.location.latitude,
            longitude: pet.location.longitude,
          },
          zoom: 14,
        }}
        markers={markers}
      />
    );
  }
}; 