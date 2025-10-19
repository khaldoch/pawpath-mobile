import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { StatusBarComponent } from '../../components/StatusBarComponent';
import { HeaderComponent } from '../../components/HeaderComponent';
import { Heart, Activity, Calendar, TrendingUp, Award, Plus } from 'lucide-react-native';

const { width } = Dimensions.get('window');

export default function WellnessScreen() {
  const [selectedPeriod, setSelectedPeriod] = useState('Week');

  const healthMetrics = [
    { label: 'Weight', value: '25.5 kg', change: '+0.2', icon: TrendingUp, color: '#4CAF50' },
    { label: 'Activity', value: '2.5 hrs', change: '+15%', icon: Activity, color: '#2196F3' },
    { label: 'Heart Rate', value: '85 bpm', change: 'Normal', icon: Heart, color: '#E91E63' },
  ];

  const upcomingEvents = [
    { title: 'Vaccination', date: 'Tomorrow', time: '10:00 AM', type: 'medical' },
    { title: 'Grooming', date: 'Friday', time: '2:00 PM', type: 'care' },
    { title: 'Vet Checkup', date: 'Next Week', time: '11:30 AM', type: 'medical' },
  ];

  const achievements = [
    { title: 'Daily Walker', description: '7 days in a row', icon: Award, earned: true },
    { title: 'Healthy Eater', description: 'Balanced diet streak', icon: Heart, earned: true },
    { title: 'Social Butterfly', description: 'Met 5 new friends', icon: Activity, earned: false },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBarComponent />
      <HeaderComponent title="Pet Wellness" showBack={false} />
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Health Overview */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Health Overview</Text>
          <View style={styles.metricsGrid}>
            {healthMetrics.map((metric, index) => (
              <View key={index} style={styles.metricCard}>
                <View style={[styles.metricIcon, { backgroundColor: metric.color }]}>
                  <metric.icon size={20} color="#fff" />
                </View>
                <Text style={styles.metricLabel}>{metric.label}</Text>
                <Text style={styles.metricValue}>{metric.value}</Text>
                <Text style={[
                  styles.metricChange,
                  { color: metric.change.includes('+') ? '#4CAF50' : '#666' }
                ]}>
                  {metric.change}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* Activity Chart */}
        <View style={styles.section}>
          <View style={styles.chartHeader}>
            <Text style={styles.sectionTitle}>Activity Trends</Text>
            <View style={styles.periodSelector}>
              {['Week', 'Month', 'Year'].map((period) => (
                <TouchableOpacity
                  key={period}
                  style={[
                    styles.periodButton,
                    selectedPeriod === period && styles.activePeriodButton
                  ]}
                  onPress={() => setSelectedPeriod(period)}
                >
                  <Text style={[
                    styles.periodText,
                    selectedPeriod === period && styles.activePeriodText
                  ]}>
                    {period}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
          
          <View style={styles.chartCard}>
            <View style={styles.chartPlaceholder}>
              <Activity size={48} color="#ddd" />
              <Text style={styles.chartPlaceholderText}>Activity Chart</Text>
              <Text style={styles.chartSubtext}>Visual representation of daily activity</Text>
            </View>
          </View>
        </View>

        {/* Upcoming Events */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Upcoming Events</Text>
            <TouchableOpacity style={styles.addButton}>
              <Plus size={20} color="#ff5b00" />
            </TouchableOpacity>
          </View>
          
          {upcomingEvents.map((event, index) => (
            <View key={index} style={styles.eventCard}>
              <View style={[
                styles.eventIcon,
                { backgroundColor: event.type === 'medical' ? '#E91E63' : '#4CAF50' }
              ]}>
                {event.type === 'medical' ? (
                  <Heart size={16} color="#fff" />
                ) : (
                  <Calendar size={16} color="#fff" />
                )}
              </View>
              <View style={styles.eventContent}>
                <Text style={styles.eventTitle}>{event.title}</Text>
                <Text style={styles.eventDateTime}>{event.date} at {event.time}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Achievements */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Achievements</Text>
          <View style={styles.achievementsGrid}>
            {achievements.map((achievement, index) => (
              <View key={index} style={[
                styles.achievementCard,
                !achievement.earned && styles.lockedAchievement
              ]}>
                <View style={[
                  styles.achievementIcon,
                  { backgroundColor: achievement.earned ? '#FF9800' : '#ddd' }
                ]}>
                  <achievement.icon size={20} color="#fff" />
                </View>
                <Text style={[
                  styles.achievementTitle,
                  !achievement.earned && styles.lockedText
                ]}>
                  {achievement.title}
                </Text>
                <Text style={[
                  styles.achievementDescription,
                  !achievement.earned && styles.lockedText
                ]}>
                  {achievement.description}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* Health Tips */}
        <View style={[styles.section, { marginBottom: 100 }]}>
          <Text style={styles.sectionTitle}>Health Tips</Text>
          <View style={styles.tipCard}>
            <Text style={styles.tipTitle}>💡 Daily Tip</Text>
            <Text style={styles.tipContent}>
              Regular exercise helps maintain your pet's physical and mental health. 
              Aim for at least 30 minutes of activity daily.
            </Text>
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
  section: {
    marginVertical: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: 'RocknRoll-One',
    color: '#292d32',
    marginBottom: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  addButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#ff5b00',
  },
  metricsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  metricCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  metricIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  metricLabel: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    color: '#666',
    marginBottom: 4,
  },
  metricValue: {
    fontSize: 16,
    fontFamily: 'PlusJakartaSans-SemiBold',
    color: '#292d32',
    marginBottom: 2,
  },
  metricChange: {
    fontSize: 10,
    fontFamily: 'Inter-Regular',
  },
  chartHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  periodSelector: {
    flexDirection: 'row',
    backgroundColor: '#f5f5f5',
    borderRadius: 20,
    padding: 2,
  },
  periodButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 18,
  },
  activePeriodButton: {
    backgroundColor: '#ff5b00',
  },
  periodText: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    color: '#666',
  },
  activePeriodText: {
    color: '#fff',
  },
  chartCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  chartPlaceholder: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  chartPlaceholderText: {
    fontSize: 16,
    fontFamily: 'RocknRoll-One',
    color: '#666',
    marginTop: 12,
  },
  chartSubtext: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    color: '#999',
    marginTop: 4,
  },
  eventCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  eventIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  eventContent: {
    flex: 1,
  },
  eventTitle: {
    fontSize: 14,
    fontFamily: 'PlusJakartaSans-SemiBold',
    color: '#292d32',
    marginBottom: 2,
  },
  eventDateTime: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    color: '#666',
  },
  achievementsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  achievementCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    width: (width - 64) / 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  lockedAchievement: {
    opacity: 0.6,
  },
  achievementIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  achievementTitle: {
    fontSize: 12,
    fontFamily: 'PlusJakartaSans-SemiBold',
    color: '#292d32',
    textAlign: 'center',
    marginBottom: 4,
  },
  achievementDescription: {
    fontSize: 10,
    fontFamily: 'Inter-Regular',
    color: '#666',
    textAlign: 'center',
  },
  lockedText: {
    color: '#999',
  },
  tipCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  tipTitle: {
    fontSize: 16,
    fontFamily: 'RocknRoll-One',
    color: '#292d32',
    marginBottom: 8,
  },
  tipContent: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#666',
    lineHeight: 20,
  },
});