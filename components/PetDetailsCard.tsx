import React, { useRef, useEffect } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, Animated } from 'react-native';
import { PanGestureHandler, State } from 'react-native-gesture-handler';
import { Battery, MapPin, Clock, Wifi, Zap, Volume2 } from 'lucide-react-native';

interface PetDetailsCardProps {
  pet: {
    name: string;
    avatar: any;
    battery: number;
    lastUpdate: string;
    location: {
      address: string;
    };
    online?: boolean;
  };
  showControls?: boolean;
  onLivePress?: () => void;
  onLightPress?: () => void;
  onSoundPress?: () => void;
  onCardDismiss?: () => void;
  isVisible?: boolean;
}

export const PetDetailsCard: React.FC<PetDetailsCardProps> = ({
  pet,
  showControls = true,
  onLivePress,
  onLightPress,
  onSoundPress,
  onCardDismiss,
  isVisible = true,
}) => {
  const translateY = useRef(new Animated.Value(0)).current;
  const opacity = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (!isVisible) {
      // Animate card up and fade out
      Animated.parallel([
        Animated.timing(translateY, {
          toValue: -400, // Slide up and disappear
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start(() => {
        onCardDismiss?.();
      });
    } else {
      // Reset animation values when card becomes visible
      translateY.setValue(0);
      opacity.setValue(1);
    }
  }, [isVisible, translateY, opacity, onCardDismiss]);

  const handlePanGesture = (event: { nativeEvent: { translationY: number } }) => {
    const { translationY } = event.nativeEvent;
    
    // Only allow upward movement
    if (translationY < 0) {
      translateY.setValue(translationY);
      opacity.setValue(1 + translationY / 200); // Fade out as it moves up
    }
  };

  const handlePanEnd = (event: { nativeEvent: { translationY: number; velocityY: number } }) => {
    const { translationY, velocityY } = event.nativeEvent;
    
    // If swiped up significantly or with enough velocity, dismiss the card
    if (translationY < -100 || velocityY < -500) {
      Animated.parallel([
        Animated.timing(translateY, {
          toValue: -400,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start(() => {
        onCardDismiss?.();
      });
    } else {
      // Snap back to original position
      Animated.parallel([
        Animated.spring(translateY, {
          toValue: 0,
          useNativeDriver: true,
        }),
        Animated.spring(opacity, {
          toValue: 1,
          useNativeDriver: true,
        }),
      ]).start();
    }
  };

  return (
    <PanGestureHandler
      onGestureEvent={handlePanGesture}
      onHandlerStateChange={({ nativeEvent }) => {
        if (nativeEvent.state === State.END) {
          handlePanEnd({ nativeEvent });
        }
      }}
    >
      <Animated.View 
        style={[
          styles.container,
          {
            transform: [{ translateY }],
            opacity,
          }
        ]}
      >
        {/* Orange Header Section */}
        <View style={styles.headerSection}>
          <View style={styles.headerLeft}>
            {pet.online && (
              <View style={styles.onlineIndicator}>
                <View style={styles.onlineDot} />
              </View>
            )}
          </View>
          <Text style={styles.headerTitle}>Detail Your Pet</Text>
          <View style={styles.headerRight}>
            <TouchableOpacity 
              style={styles.dismissButton}
              onPress={() => {
                Animated.parallel([
                  Animated.timing(translateY, {
                    toValue: -400,
                    duration: 300,
                    useNativeDriver: true,
                  }),
                  Animated.timing(opacity, {
                    toValue: 0,
                    duration: 300,
                    useNativeDriver: true,
                  }),
                ]).start(() => {
                  onCardDismiss?.();
                });
              }}
            >
              <Text style={styles.dismissButtonText}>×</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* White Content Section */}
        <View style={styles.contentSection}>
          {/* Pet Name and Battery */}
          <View style={styles.petNameRow}>
            <View style={styles.petNameContainer}>
              <Image source={pet.avatar} style={styles.petIcon} />
              <Text style={styles.petName}>{pet.name}</Text>
            </View>
            <View style={styles.batteryContainer}>
              <Text style={styles.batteryText}>{pet.battery}%</Text>
              <Battery size={16} color="#4CD964" />
            </View>
          </View>

          {/* Pet Details */}
          <View style={styles.infoRow}>
            <MapPin size={16} color="#666" />
            <Text style={styles.infoLabel}>Location</Text>
            <Text style={styles.infoValue}>{pet.location.address}</Text>
          </View>

          <View style={styles.infoRow}>
            <Clock size={16} color="#666" />
            <Text style={styles.infoLabel}>Last Update</Text>
            <Text style={styles.infoValue}>{pet.lastUpdate}</Text>
          </View>

          {/* Control Buttons */}
          {showControls && (
            <View style={styles.controlButtons}>
              <TouchableOpacity style={styles.controlButton} onPress={onLivePress}>
                <View style={styles.buttonIconContainer}>
                  <Wifi size={24} color="#FF701F" />
                </View>
                <Text style={styles.controlButtonText}>Live</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.controlButton} onPress={onLightPress}>
                <View style={styles.buttonIconContainer}>
                  <Zap size={24} color="#FF701F" />
                </View>
                <Text style={styles.controlButtonText}>Light</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.controlButton} onPress={onSoundPress}>
                <View style={styles.buttonIconContainer}>
                  <Volume2 size={24} color="#FF701F" />
                </View>
                <Text style={styles.controlButtonText}>Sound</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </Animated.View>
    </PanGestureHandler>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#f8f9fa',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  headerSection: {
    backgroundColor: '#FF701F',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  headerLeft: {
    width: 40,
    alignItems: 'flex-start',
  },
  headerTitle: {
    fontFamily: 'Quicksand',
    fontWeight: '600',
    fontSize: 18,
    color: '#fff',
    textAlign: 'center',
    flex: 1,
  },
  headerRight: {
    width: 40,
    alignItems: 'flex-end',
  },
  onlineIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#4CD964',
    borderWidth: 2,
    borderColor: '#fff',
  },
  onlineDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#4CD964',
  },
  petAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#fff',
  },
  contentSection: {
    backgroundColor: '#fff',
    padding: 20,
  },
  petNameRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  petNameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  petIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    marginRight: 8,
  },
  petName: {
    fontSize: 16,
    fontFamily: 'Quicksand',
    fontWeight: '600',
    color: '#292d32',
  },
  batteryContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  batteryText: {
    fontSize: 14,
    fontFamily: 'Quicksand',
    fontWeight: '600',
    color: '#292d32',
    marginRight: 4,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  infoLabel: {
    fontSize: 14,
    fontFamily: 'Quicksand',
    color: '#666',
    marginLeft: 8,
    marginRight: 8,
    minWidth: 80,
  },
  infoValue: {
    fontSize: 14,
    fontFamily: 'Quicksand',
    color: '#292d32',
    flex: 1,
  },
  controlButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 20,
    marginTop: 16,
  },
  controlButton: {
    backgroundColor: '#f5f5f5',
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  buttonIconContainer: {
    marginBottom: 4,
  },
  controlButtonText: {
    fontSize: 12,
    fontFamily: 'Quicksand',
    fontWeight: '600',
    color: '#FF701F',
  },
  dismissButton: {
    width: 30,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 15,
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  dismissButtonText: {
    fontSize: 20,
    color: '#fff',
    fontWeight: 'bold',
  },
}); 