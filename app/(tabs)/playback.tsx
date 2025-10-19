import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { StatusBarComponent } from '../../components/StatusBarComponent';
import { HeaderComponent } from '../../components/HeaderComponent';
import { Play, Pause, SkipBack, SkipForward, Volume2 } from 'lucide-react-native';

export default function PlaybackScreen() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrack, setCurrentTrack] = useState(0);

  const tracks = [
    {
      id: 1,
      title: 'Calming Nature Sounds',
      artist: 'Pet Relaxation',
      duration: '15:30',
      image: 'https://images.pexels.com/photos/33109/fall-autumn-red-season.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&dpr=1',
    },
    {
      id: 2,
      title: 'Classical for Pets',
      artist: 'Mozart & Friends',
      duration: '12:45',
      image: 'https://images.pexels.com/photos/164821/pexels-photo-164821.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&dpr=1',
    },
    {
      id: 3,
      title: 'Thunderstorm Therapy',
      artist: 'Weather Sounds',
      duration: '20:15',
      image: 'https://images.pexels.com/photos/1118873/pexels-photo-1118873.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&dpr=1',
    },
  ];

  const togglePlayback = () => {
    setIsPlaying(!isPlaying);
  };

  const nextTrack = () => {
    setCurrentTrack((prev) => (prev + 1) % tracks.length);
  };

  const previousTrack = () => {
    setCurrentTrack((prev) => (prev - 1 + tracks.length) % tracks.length);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBarComponent />
      <HeaderComponent title="Pet Music" showBack={false} />
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Now Playing Card */}
        <View style={styles.nowPlayingCard}>
          <Image
            source={{ uri: tracks[currentTrack].image }}
            style={styles.albumArt}
          />
          <View style={styles.trackInfo}>
            <Text style={styles.trackTitle}>{tracks[currentTrack].title}</Text>
            <Text style={styles.trackArtist}>{tracks[currentTrack].artist}</Text>
            <Text style={styles.trackDuration}>{tracks[currentTrack].duration}</Text>
          </View>
          
          {/* Progress Bar */}
          <View style={styles.progressContainer}>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: '35%' }]} />
            </View>
            <View style={styles.timeLabels}>
              <Text style={styles.timeText}>5:25</Text>
              <Text style={styles.timeText}>{tracks[currentTrack].duration}</Text>
            </View>
          </View>

          {/* Controls */}
          <View style={styles.controls}>
            <TouchableOpacity style={styles.controlButton} onPress={previousTrack}>
              <SkipBack size={24} color="#292d32" />
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.playButton} onPress={togglePlayback}>
              {isPlaying ? (
                <Pause size={32} color="#fff" />
              ) : (
                <Play size={32} color="#fff" />
              )}
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.controlButton} onPress={nextTrack}>
              <SkipForward size={24} color="#292d32" />
            </TouchableOpacity>
          </View>

          {/* Volume */}
          <View style={styles.volumeContainer}>
            <Volume2 size={20} color="#666" />
            <View style={styles.volumeBar}>
              <View style={[styles.volumeFill, { width: '70%' }]} />
            </View>
          </View>
        </View>

        {/* Playlist */}
        <View style={styles.playlistSection}>
          <Text style={styles.sectionTitle}>Relaxation Playlist</Text>
          {tracks.map((track, index) => (
            <TouchableOpacity
              key={track.id}
              style={[
                styles.playlistItem,
                currentTrack === index && styles.activePlaylistItem
              ]}
              onPress={() => setCurrentTrack(index)}
            >
              <Image source={{ uri: track.image }} style={styles.playlistImage} />
              <View style={styles.playlistInfo}>
                <Text style={[
                  styles.playlistTitle,
                  currentTrack === index && styles.activePlaylistText
                ]}>
                  {track.title}
                </Text>
                <Text style={styles.playlistArtist}>{track.artist}</Text>
              </View>
              <Text style={styles.playlistDuration}>{track.duration}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Categories */}
        <View style={styles.categoriesSection}>
          <Text style={styles.sectionTitle}>Categories</Text>
          <View style={styles.categoriesGrid}>
            {['Calming', 'Classical', 'Nature', 'White Noise'].map((category, index) => (
              <TouchableOpacity key={index} style={styles.categoryCard}>
                <Text style={styles.categoryText}>{category}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fcfcfc',
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 20,
  },
  nowPlayingCard: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 24,
    marginVertical: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 3,
  },
  albumArt: {
    width: 200,
    height: 200,
    borderRadius: 16,
    marginBottom: 20,
  },
  trackInfo: {
    alignItems: 'center',
    marginBottom: 24,
  },
  trackTitle: {
    fontSize: 20,
    fontFamily: 'RocknRoll-One',
    color: '#292d32',
    textAlign: 'center',
    marginBottom: 4,
  },
  trackArtist: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    color: '#666',
    marginBottom: 8,
  },
  trackDuration: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#999',
  },
  progressContainer: {
    width: '100%',
    marginBottom: 24,
  },
  progressBar: {
    height: 4,
    backgroundColor: '#eaeaea',
    borderRadius: 2,
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#ff5b00',
    borderRadius: 2,
  },
  timeLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  timeText: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    color: '#666',
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 32,
    marginBottom: 24,
  },
  controlButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#f5f5f5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  playButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#ff5b00',
    justifyContent: 'center',
    alignItems: 'center',
  },
  volumeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    gap: 12,
  },
  volumeBar: {
    flex: 1,
    height: 4,
    backgroundColor: '#eaeaea',
    borderRadius: 2,
  },
  volumeFill: {
    height: '100%',
    backgroundColor: '#ff5b00',
    borderRadius: 2,
  },
  playlistSection: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: 'RocknRoll-One',
    color: '#292d32',
    marginBottom: 16,
  },
  playlistItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  activePlaylistItem: {
    backgroundColor: '#fff5f0',
    borderWidth: 1,
    borderColor: '#ff5b00',
  },
  playlistImage: {
    width: 48,
    height: 48,
    borderRadius: 8,
    marginRight: 12,
  },
  playlistInfo: {
    flex: 1,
  },
  playlistTitle: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#292d32',
    marginBottom: 2,
  },
  activePlaylistText: {
    color: '#ff5b00',
    fontFamily: 'PlusJakartaSans-SemiBold',
  },
  playlistArtist: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    color: '#666',
  },
  playlistDuration: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    color: '#999',
  },
  categoriesSection: {
    marginBottom: 100,
  },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  categoryCard: {
    backgroundColor: '#fff',
    borderRadius: 20,
    paddingHorizontal: 20,
    paddingVertical: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  categoryText: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#292d32',
  },
});