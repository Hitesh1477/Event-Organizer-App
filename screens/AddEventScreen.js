import React, { useState, useEffect } from 'react';
import { View, TextInput, StyleSheet, TouchableWithoutFeedback, Keyboard, Alert, Platform } from 'react-native';
import { Button, ActivityIndicator, Text } from 'react-native-paper';
import DateTimePicker from '@react-native-community/datetimepicker';
import { supabase } from '../supabaseClient';

const AddEventScreen = ({ navigation, route }) => {
  const [title, setTitle] = useState('');
  const [date, setDate] = useState(new Date());
  const [formattedDate, setFormattedDate] = useState('');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);

  // Format the date when component mounts or date changes
  useEffect(() => {
    const formatted = formatDate(date);
    setFormattedDate(formatted);
  }, [date]);

  // Update location if coming from MapScreen
  useEffect(() => {
    if (route.params?.selectedLocation) {
      setLocation(route.params.selectedLocation);
    }
  }, [route.params?.selectedLocation]);

  // Format date to YYYY-MM-DD
  const formatDate = (date) => {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${year}-${month}-${day}`;
  };

  // Handle date change from picker
  const onDateChange = (event, selectedDate) => {
    setShowDatePicker(Platform.OS === 'ios');
    if (selectedDate) {
      setDate(selectedDate);
    }
  };

  // Save event to Supabase
  const saveEvent = async () => {
    // Form validation
    if (!title.trim()) {
      Alert.alert('Missing Information', 'Please enter an event title');
      return;
    }
    
    if (!formattedDate) {
      Alert.alert('Missing Information', 'Please select a date for your event');
      return;
    }
    
    if (!location.trim()) {
      Alert.alert('Missing Information', 'Please select a location for your event');
      return;
    }

    setLoading(true);

    try {
      const { data, error } = await supabase
        .from('events')
        .insert([{ 
          title, 
          date: formattedDate, 
          location,
          description,
          created_at: new Date().toISOString(),
          user_id: supabase.auth.user()?.id // Add user ID if using authentication
        }]);

      if (error) {
        throw error;
      }

      Alert.alert(
        'Success',
        'Event created successfully!',
        [{ text: 'OK', onPress: () => navigation.navigate('EventListScreen') }]
      );
    } catch (error) {
      console.error('Error saving event:', error.message);
      Alert.alert('Error', `Failed to save event: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View style={styles.container}>
        <Text style={styles.header}>Create New Event</Text>

        <TextInput
          style={styles.input}
          value={title}
          placeholder="Event Title"
          onChangeText={setTitle}
          maxLength={50}
        />

        {/* Date Picker */}
        <TouchableWithoutFeedback onPress={() => setShowDatePicker(true)}>
          <View style={styles.dateContainer}>
            <Text style={styles.dateLabel}>Event Date:</Text>
            <Text style={styles.dateText}>{formattedDate || 'Select a date'}</Text>
          </View>
        </TouchableWithoutFeedback>

        {showDatePicker && (
          <DateTimePicker
            value={date}
            mode="date"
            display="default"
            onChange={onDateChange}
            minimumDate={new Date()}
          />
        )}

        {/* Location Field */}
        <TextInput 
          style={styles.input} 
          value={location} 
          placeholder="Location" 
          editable={false} 
        />

        {/* Description Field */}
        <TextInput
          style={[styles.input, styles.textArea]}
          value={description}
          placeholder="Event Description (optional)"
          onChangeText={setDescription}
          multiline
          numberOfLines={4}
          textAlignVertical="top"
        />

        {/* Buttons */}
        <View style={styles.buttonContainer}>
          <Button 
            mode="outlined" 
            onPress={() => navigation.navigate('MapScreen')}
            style={styles.button}
            icon="map-marker"
          >
            Select Location
          </Button>

          <Button 
            mode="contained" 
            onPress={saveEvent} 
            disabled={loading}
            style={styles.button}
            icon="check"
          >
            {loading ? 'Saving...' : 'Save Event'}
          </Button>
        </View>

        {loading && <ActivityIndicator style={styles.loader} size="large" />}
      </View>
    </TouchableWithoutFeedback>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f8f9fa'
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center'
  },
  input: {
    height: 50,
    borderColor: '#ddd',
    borderWidth: 1,
    marginBottom: 15,
    paddingHorizontal: 15,
    borderRadius: 8,
    backgroundColor: 'white'
  },
  textArea: {
    height: 100,
    paddingTop: 10
  },
  dateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 50,
    borderColor: '#ddd',
    borderWidth: 1,
    marginBottom: 15,
    paddingHorizontal: 15,
    borderRadius: 8,
    backgroundColor: 'white'
  },
  dateLabel: {
    marginRight: 10,
    fontWeight: '500',
    color: '#444'
  },
  dateText: {
    flex: 1,
    color: '#333'
  },
  buttonContainer: {
    marginTop: 10
  },
  button: {
    marginBottom: 15,
    paddingVertical: 5
  },
  loader: {
    marginTop: 20
  }
});

export default AddEventScreen;