import React, { useState, useEffect } from 'react';
import { View, FlatList, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { Button, Card, Text } from 'react-native-paper';
import { supabase } from '../supabaseClient';

const EventListScreen = ({ navigation }) => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true); // ✅ Added loading state

  // Fetch Events from Supabase
  const loadEvents = async () => {
    setLoading(true);
    const { data, error } = await supabase.from('events').select('*');
    if (error) {
      console.error('Error fetching events:', error.message);
    } else {
      setEvents(data);
    }
    setLoading(false);
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', loadEvents);
    return unsubscribe;
  }, [navigation]);

  // ✅ Prevents blank screen while fetching data
  if (loading) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color="#6200EE" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Button
        mode="contained"
        onPress={() => navigation.navigate('AddEvent')}
        style={styles.addButton}
      >
        Add Event
      </Button>
      
      <FlatList
        data={events}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => navigation.navigate('EventDetails', { event: item })}
          >
            <Card style={styles.card}>
              <Card.Content>
                <Text variant="titleLarge">{item.title}</Text>
                <Text variant="bodyMedium">📅 {item.date}</Text>
                <Text variant="bodySmall">📍 {item.location}</Text>
              </Card.Content>
            </Card>
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f8f9fa' },
  loaderContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  addButton: { marginBottom: 10, backgroundColor: '#6200EE' },
  card: { marginVertical: 8, padding: 16, backgroundColor: '#ffffff', borderRadius: 8, elevation: 4 },
});

export default EventListScreen;
