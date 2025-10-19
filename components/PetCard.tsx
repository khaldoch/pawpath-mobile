import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { CreditCard as Edit3, Heart } from 'lucide-react-native';
import { useRouter } from 'expo-router';

interface Pet {
  id: number;
  name: string;
  type: string;
  breed: string;
  age: string;
  image: string;
}

interface PetCardProps {
  pet: Pet;
}

export const PetCard: React.FC<PetCardProps> = ({ pet }) => {
  const router = useRouter();

  const handleEdit = () => {
    router.push('/profile');
  };

  return (
    <View style={styles.petCard}>
      <Image source={{ uri: pet.image }} style={styles.petImage} />
      <View style={styles.petInfo}>
        <View style={styles.petHeader}>
          <Text style={styles.petName}>{pet.name}</Text>
          <TouchableOpacity style={styles.editButton} onPress={handleEdit}>
            <Edit3 size={16} color="#ff5b00" />
          </TouchableOpacity>
        </View>
        <Text style={styles.petDetails}>{pet.type} • {pet.breed}</Text>
        <Text style={styles.petAge}>{pet.age} old</Text>
        
        <View style={styles.petActions}>
          <TouchableOpacity style={styles.actionButton}>
            <Heart size={16} color="#E91E63" />
            <Text style={styles.actionText}>Health</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  petCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    flexDirection: 'row',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  petImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginRight: 16,
  },
  petInfo: {
    flex: 1,
    justifyContent: 'space-between',
  },
  petHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  petName: {
    fontSize: 18,
    fontFamily: 'RocknRoll-One',
    color: '#292d32',
  },
  editButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#fff5f0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  petDetails: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#666',
    marginBottom: 2,
  },
  petAge: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    color: '#999',
    marginBottom: 12,
  },
  petActions: {
    flexDirection: 'row',
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginRight: 8,
  },
  actionText: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    color: '#666',
    marginLeft: 4,
  },
});