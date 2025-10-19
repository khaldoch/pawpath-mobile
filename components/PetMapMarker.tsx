import React from 'react';
import { View, Image, StyleSheet } from 'react-native';

interface PetMapMarkerProps {
  petAvatar: any;
  size?: 'small' | 'medium' | 'large';
  isOnline?: boolean;
}

export const PetMapMarker: React.FC<PetMapMarkerProps> = ({
  petAvatar,
  size = 'medium',
  isOnline = true,
}) => {
  const getMarkerSize = () => {
    switch (size) {
      case 'small':
        return { circle: 40, image: 32, pin: 8 };
      case 'large':
        return { circle: 72, image: 64, pin: 12 };
      default:
        return { circle: 52, image: 44, pin: 10 };
    }
  };

  const markerSize = getMarkerSize();

  return (
    <View style={styles.markerContainer}>
      {/* Circular Dog Avatar */}
      <View 
        style={[
          styles.markerCircle,
          {
            width: markerSize.circle,
            height: markerSize.circle,
            borderRadius: markerSize.circle / 2,
          }
        ]}
      >
        <Image 
          source={petAvatar} 
          style={[
            styles.markerImage,
            {
              width: markerSize.image,
              height: markerSize.image,
              borderRadius: markerSize.image / 2,
            }
          ]} 
        />
        {isOnline && <View style={styles.onlineIndicator} />}
      </View>
      
      {/* Orange Downward Triangle Marker */}
      <View 
        style={[
          styles.markerPin,
          {
            width: markerSize.pin * 2,
            height: markerSize.pin * 1.5,
          }
        ]} 
      />
    </View>
  );
};

const styles = StyleSheet.create({
  markerContainer: {
    alignItems: 'center',
  },
  markerCircle: {
    backgroundColor: '#fff',
    borderWidth: 3,
    borderColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 5,
    position: 'relative',
  },
  markerImage: {
    resizeMode: 'cover',
  },
  onlineIndicator: {
    position: 'absolute',
    top: 4,
    right: 4,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#4CD964',
    borderWidth: 2,
    borderColor: '#fff',
  },
  markerPin: {
    backgroundColor: '#FF701F',
    transform: [{ rotate: '45deg' }],
    marginTop: -6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 3,
  },
}); 