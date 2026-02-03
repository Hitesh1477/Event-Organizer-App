import React from 'react';
import { View } from 'react-native';
import { Card, Text, Button } from 'react-native-paper';
import styles from '../styles';

const EventDetailsScreen = ({ route, navigation }) => {
  const { event } = route.params;

  return (
    <View style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleLarge">{event.title}</Text>
          <Text variant="bodyMedium">📅 {event.date}</Text>
          <Text variant="bodySmall">📍 {event.location}</Text>
        </Card.Content>
      </Card>
      <Button mode="contained" onPress={() => navigation.goBack()}>
        Back
      </Button>
    </View>
  );
};

export default EventDetailsScreen;
