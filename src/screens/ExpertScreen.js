// ExpertPage.js
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
  Modal,
  Alert,
} from 'react-native';
import {
  Card,
  Avatar,
  Button,
  Chip,
  TextInput,
  RadioButton,
} from 'react-native-paper';
import Icon from '@react-native-vector-icons/material-icons';

import { useTheme } from '../context/ThemeContext';
import { SafeAreaView } from 'react-native-safe-area-context';

const ExpertPage = ({ navigation }) => {
  const { colors } = useTheme();

  const [experts, setExperts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedExpert, setSelectedExpert] = useState(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const [bookingData, setBookingData] = useState({
    date: '',
    time: '',
    duration: '30',
    message: '',
  });

  // Mock data
  const mockExperts = [
    {
      id: '1',
      name: 'Dr. Sarah Johnson',
      avatar: 'https://randomuser.me/api/portraits/women/1.jpg',
      title: 'Senior Software Architect',
      company: 'Google',
      expertise: ['React Native', 'Mobile Architecture', 'Performance Optimization'],
      category: 'development',
      rating: 4.9,
      reviews: 127,
      hourlyRate: 150,
      verified: true,
      badge: 'Top Expert',
      bio: 'Senior Software Architect at Google with 10+ years of experience building scalable mobile applications.',
      services: [
        { id: 's1', name: 'Code Review', duration: '30 min', price: 75, description: 'Comprehensive code review with detailed feedback.' },
        { id: 's2', name: 'Architecture Consultation', duration: '60 min', price: 150, description: 'Deep dive into app architecture.' },
        { id: 's3', name: 'Performance Audit', duration: '90 min', price: 225, description: 'Complete performance analysis.' },
      ],
      availability: 'Available this week',
      responseTime: '2 hours',
      languages: ['English', 'Spanish'],
    },
    {
      id: '2',
      name: 'Michael Chen',
      avatar: 'https://randomuser.me/api/portraits/men/2.jpg',
      title: 'Lead UI/UX Designer',
      company: 'Apple',
      expertise: ['Mobile Design', 'User Experience', 'Design Systems'],
      category: 'design',
      rating: 4.8,
      reviews: 89,
      hourlyRate: 120,
      verified: true,
      badge: 'Design Expert',
      bio: 'Lead UI/UX Designer at Apple specializing in mobile design patterns.',
      services: [
        { id: 's4', name: 'Design Review', duration: '45 min', price: 90, description: 'Detailed review of your app design.' },
        { id: 's5', name: 'Design System Setup', duration: '120 min', price: 240, description: 'Create a comprehensive design system.' },
      ],
      availability: 'Available next week',
      responseTime: '4 hours',
      languages: ['English', 'Mandarin'],
    },
    {
      id: '3',
      name: 'Emily Rodriguez',
      avatar: 'https://randomuser.me/api/portraits/women/3.jpg',
      title: 'Career Coach',
      company: 'Tech Careers Pro',
      expertise: ['Career Development', 'Interview Prep', 'Resume Writing'],
      category: 'career',
      rating: 4.9,
      reviews: 203,
      hourlyRate: 80,
      verified: true,
      badge: 'Career Expert',
      bio: 'Professional career coach helping developers advance their careers.',
      services: [
        { id: 's6', name: 'Resume Review', duration: '30 min', price: 40, description: 'Professional resume review.' },
        { id: 's7', name: 'Mock Interview', duration: '60 min', price: 80, description: 'Practice technical and behavioral interviews.' },
        { id: 's8', name: 'Career Strategy Session', duration: '90 min', price: 120, description: 'Comprehensive career planning.' },
      ],
      availability: 'Available today',
      responseTime: '1 hour',
      languages: ['English', 'Spanish'],
    },
  ];

  const mockCategories = [
    { id: 'all', name: 'All', icon: 'apps' },
    { id: 'development', name: 'Development', icon: 'code' },
    { id: 'design', name: 'Design', icon: 'palette' },
    { id: 'career', name: 'Career', icon: 'work' },
    { id: 'business', name: 'Business', icon: 'business' },
  ];

  useEffect(() => {
    setExperts(mockExperts);
    setCategories(mockCategories);
  }, []);

  const getFilteredExperts = () => {
    let filtered = experts;
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(expert => expert.category === selectedCategory);
    }
    if (searchQuery) {
      filtered = filtered.filter(
        expert =>
          expert.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          expert.expertise.some(skill => skill.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }
    return filtered;
  };

  const handleBookService = (expert, service) => {
    setSelectedExpert(expert);
    setSelectedService(service);
    setShowBookingModal(true);
  };

  const handleConfirmBooking = () => {
    if (!bookingData.date || !bookingData.time) {
      Alert.alert('Error', 'Please select date and time for your consultation.');
      return;
    }
    Alert.alert(
      'Booking Confirmed!',
      `Your ${selectedService.name} session with ${selectedExpert.name} has been booked for ${bookingData.date} at ${bookingData.time}.`,
      [
        {
          text: 'OK',
          onPress: () => {
            setShowBookingModal(false);
            setSelectedExpert(null);
            setSelectedService(null);
            setBookingData({ date: '', time: '', duration: '30', message: '' });
          },
        },
      ]
    );
  };

  const renderExpert = ({ item }) => (
    
    <Card style={[styles.expertCard, { backgroundColor: colors.surface }]}>
      <Card.Content style={styles.expertContent}>
        <View style={styles.expertHeader}>
          <Avatar.Image size={60} source={{ uri: item.avatar }} />
          <View style={styles.expertInfo}>
            <View style={styles.expertNameRow}>
              <Text style={[styles.expertName, { color: colors.text }]}>{item.name}</Text>
              {item.verified && <Icon name="verified" size={16} color={colors.primary} />}
            </View>
            <Text style={[styles.expertTitle, { color: colors.textSecondary }]}>{item.title}</Text>
            <Text style={[styles.expertCompany, { color: colors.textSecondary }]}>{item.company}</Text>
            {item.badge && (
              <Chip style={[styles.badgeChip, { backgroundColor: colors.primary }]} textStyle={[styles.badgeText, { color: colors.text }]}>
                {item.badge}
              </Chip>
            )}
          </View>
          <View style={styles.expertMeta}>
            <View style={styles.ratingContainer}>
              <Icon name="star" size={16} color={colors.primary} />
              <Text style={[styles.rating, { color: colors.text }]}>{item.rating}</Text>
              <Text style={[styles.reviews, { color: colors.textSecondary }]}>{`(${item.reviews})`}</Text>
            </View>
            <Text style={[styles.hourlyRate, { color: colors.primary }]}>{`$${item.hourlyRate}/hr`}</Text>
          </View>
        </View>
        <Text style={[styles.bio, { color: colors.text }]} numberOfLines={2}>{item.bio}</Text>
        <View style={styles.expertiseContainer}>
          {item.expertise.map((skill, index) => (
            <Chip key={index} style={[styles.expertiseChip, { backgroundColor: colors.secondary }]} textStyle={[styles.expertiseText, { color: colors.text }]}>{skill}</Chip>
          ))}
        </View>
        <View style={styles.availabilityInfo}>
          <View style={styles.availabilityItem}>
            <Icon name="schedule" size={14} color={colors.textSecondary} />
            <Text style={[styles.availabilityText, { color: colors.textSecondary }]}>{item.availability}</Text>
          </View>
          <View style={styles.availabilityItem}>
            <Icon name="reply" size={14} color={colors.textSecondary} />
            <Text style={[styles.availabilityText, { color: colors.textSecondary }]}>Responds in {item.responseTime}</Text>
          </View>
        </View>
        <View style={styles.servicesContainer}>
          <Text style={[styles.servicesTitle, { color: colors.text }]}>Services</Text>
          {item.services.map(service => (
            <View key={service.id} style={styles.serviceItem}>
              <View style={styles.serviceInfo}>
                <Text style={[styles.serviceName, { color: colors.text }]}>{service.name}</Text>
                <Text style={[styles.serviceDescription, { color: colors.textSecondary }]} numberOfLines={1}>{service.description}</Text>
                <View style={styles.serviceDetails}>
                  <Text style={[styles.serviceDuration, { color: colors.textSecondary }]}>{service.duration}</Text>
                  <Text style={[styles.servicePrice, { color: colors.primary }]}>{`$${service.price}`}</Text>
                </View>
              </View>
              <Button mode="contained" onPress={() => handleBookService(item, service)} style={[styles.bookButton, { backgroundColor: colors.primary }]}>{'Book'}</Button>
            </View>
          ))}
        </View>
      </Card.Content>
    </Card>
  );

  const renderBookingModal = () => (
    <Modal visible={showBookingModal} animationType="slide" presentationStyle="pageSheet">
      <View style={[styles.modalContainer, { backgroundColor: colors.background }]}>
        <View style={[styles.modalHeader, { backgroundColor: colors.surface }]}>
          <Text style={[styles.modalTitle, { color: colors.text }]}>Book Consultation</Text>
          <TouchableOpacity onPress={() => setShowBookingModal(false)}>
            <Icon name="close" size={24} color={colors.text} />
          </TouchableOpacity>
        </View>
        <ScrollView style={styles.modalContent}>
          {selectedExpert && selectedService && (
            <>
              <Card style={[styles.summaryCard, { backgroundColor: colors.surface }]}>
                <Card.Content>
                  <View style={styles.summaryHeader}>
                    <Avatar.Image size={40} source={{ uri: selectedExpert.avatar }} />
                    <View style={styles.summaryInfo}>
                      <Text style={[styles.summaryName, { color: colors.text }]}>{selectedExpert.name}</Text>
                      <Text style={[styles.summaryService, { color: colors.textSecondary }]}>{selectedService.name}</Text>
                    </View>
                    <Text style={[styles.summaryPrice, { color: colors.primary }]}>{`$${selectedService.price}`}</Text>
                  </View>
                  <Text style={[styles.summaryDescription, { color: colors.text }]}>{selectedService.description}</Text>
                </Card.Content>
              </Card>
              <View style={styles.formSection}>
                <Text style={[styles.sectionTitle, { color: colors.text }]}>Select Date & Time</Text>
                <TextInput
                  label="Date"
                  value={bookingData.date}
                  onChangeText={text => setBookingData({ ...bookingData, date: text })}
                  style={[styles.input, { backgroundColor: colors.surface }]}
                  mode="outlined"
                  placeholder="YYYY-MM-DD"
                />
                <TextInput
                  label="Time"
                  value={bookingData.time}
                  onChangeText={text => setBookingData({ ...bookingData, time: text })}
                  style={[styles.input, { backgroundColor: colors.surface }]}
                  mode="outlined"
                  placeholder="HH:MM"
                />
                <Text style={[styles.sectionTitle, { color: colors.text }]}>Duration</Text>
                <RadioButton.Group
                  onValueChange={value => setBookingData({ ...bookingData, duration: value })}
                  value={bookingData.duration}>
                  <View style={styles.radioItem}>
                    <RadioButton value="30" />
                    <Text style={[styles.radioLabel, { color: colors.text }]}>30 minutes</Text>
                  </View>
                  <View style={styles.radioItem}>
                    <RadioButton value="60" />
                    <Text style={[styles.radioLabel, { color: colors.text }]}>60 minutes</Text>
                  </View>
                  <View style={styles.radioItem}>
                    <RadioButton value="90" />
                    <Text style={[styles.radioLabel, { color: colors.text }]}>90 minutes</Text>
                  </View>
                </RadioButton.Group>
                <TextInput
                  label="Message (Optional)"
                  value={bookingData.message}
                  onChangeText={text => setBookingData({ ...bookingData, message: text })}
                  style={[styles.input, { backgroundColor: colors.surface }]}
                  mode="outlined"
                  multiline
                  numberOfLines={3}
                  placeholder="Tell the expert what you'd like to discuss..."
                />
              </View>
              <Button mode="contained" onPress={handleConfirmBooking} style={[styles.confirmButton, { backgroundColor: colors.primary }]}>{`Confirm Booking - $${selectedService.price}`}</Button>
            </>
          )}
        </ScrollView>
      </View>
    </Modal>
  );

  return (
           <SafeAreaView style={{ backgroundColor: colors.background }}>
    
  
      <View style={[styles.header, { backgroundColor: colors.background }]}>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Expert Consultations</Text>
      </View>

      <FlatList
        data={getFilteredExperts()}
        renderItem={renderExpert}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.expertsList}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Icon name="person-search" size={64} color={colors.textSecondary} />
            <Text style={[styles.emptyTitle, { color: colors.text }]}>No experts found</Text>
            <Text style={[styles.emptyMessage, { color: colors.textSecondary }]}>
              Try adjusting your search or category filter.
            </Text>
          </View>
        }
      />

      {renderBookingModal()}
   
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { paddingHorizontal: 16, paddingVertical: 16, elevation: 2 },
  headerTitle: { fontSize: 20, fontWeight: 'bold' },
  headerSubtitle: { fontSize: 14, marginTop: 4, marginBottom: 16 },
  expertsList: { paddingVertical:10,paddingHorizontal:10 },
  expertCard: { marginBottom: 16, elevation: 2, },
  expertContent: { padding: 16 },
  expertHeader: { flexDirection: 'row', marginBottom: 12 },
  expertInfo: { flex: 1, marginLeft: 12 },
  expertNameRow: { flexDirection: 'row', alignItems: 'center' },
  expertName: { fontSize: 14, fontWeight: 'bold', marginRight: 6 },
  expertTitle: { fontSize: 14, marginTop: 2 },
  expertCompany: { fontSize: 12, marginTop: 2 },
  badgeChip: { marginTop: 6, alignSelf: 'flex-start' },
  badgeText: { fontSize: 10 },
  expertMeta: { alignItems: 'flex-end' },
  ratingContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
  rating: { fontSize: 14, fontWeight: 'bold', marginLeft: 4 },
  reviews: { fontSize: 12, marginLeft: 4 },
  hourlyRate: { fontSize: 16, fontWeight: 'bold' },
  bio: { fontSize: 14, lineHeight: 20, marginBottom: 12 },
  expertiseContainer: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 12 },
  expertiseChip: { margin: 2 },
  expertiseText: { fontSize: 12 },
  availabilityInfo: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 },
  availabilityItem: { flexDirection: 'row', alignItems: 'center' },
  availabilityText: { fontSize: 12, marginLeft: 4 },
  servicesContainer: { borderTopWidth: 1, paddingTop: 16, borderTopColor: '#ccc' },
  servicesTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 12 },
  serviceItem: { flexDirection: 'row', alignItems: 'center', marginBottom: 12, paddingBottom: 12, borderBottomWidth: 1, borderBottomColor: '#ccc' },
  serviceInfo: { flex: 1 },
  serviceName: { fontSize: 14, fontWeight: 'bold' },
  serviceDescription: { fontSize: 12, marginTop: 2 },
  serviceDetails: { flexDirection: 'row', marginTop: 4 },
  serviceDuration: { fontSize: 12, marginRight: 12 },
  servicePrice: { fontSize: 14, fontWeight: 'bold' },
  bookButton: { marginLeft: 12 },
  modalContainer: { flex: 1 },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, elevation: 2 },
  modalTitle: { fontSize: 20, fontWeight: 'bold' },
  modalContent: { flex: 1, padding: 16 },
  summaryCard: { marginBottom: 20, elevation: 2 },
  summaryHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  summaryInfo: { flex: 1, marginLeft: 12 },
  summaryName: { fontSize: 16, fontWeight: 'bold' },
  summaryService: { fontSize: 14 },
  summaryPrice: { fontSize: 18, fontWeight: 'bold' },
  summaryDescription: { fontSize: 14, lineHeight: 20 },
  formSection: { marginBottom: 20 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 12 },
  input: { marginBottom: 12 },
  radioItem: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  radioLabel: { fontSize: 14 },
  confirmButton: { paddingVertical: 8, marginBottom: 32 },
  emptyState: { alignItems: 'center', justifyContent: 'center', paddingVertical: 64, paddingHorizontal: 32 },
  emptyTitle: { fontSize: 20, fontWeight: 'bold', marginTop: 16, marginBottom: 8 },
  emptyMessage: { fontSize: 16, textAlign: 'center', lineHeight: 24 },
});

export default ExpertPage;
