import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import * as Location from 'expo-location';
import { Button, IconButton } from 'react-native-paper';

const MapScreen = ({ navigation }) => {
  const [currentLocation, setCurrentLocation] = useState(null);
  const [selectedMarker, setSelectedMarker] = useState(null);
  const [selectedPlace, setSelectedPlace] = useState('');

  useEffect(() => {
    getCurrentLocation();
  }, []);

  // Get user's current location
  const getCurrentLocation = async () => {
    let { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission Denied', 'Please enable location permissions.');
      return;
    }

    let location = await Location.getCurrentPositionAsync({});
    setCurrentLocation({
      latitude: location.coords.latitude,
      longitude: location.coords.longitude,
      latitudeDelta: 0.01,
      longitudeDelta: 0.01,
    });
  };

  // Convert lat/lng to place name
  const getPlaceName = async (latitude, longitude) => {
    try {
      let reverseGeocode = await Location.reverseGeocodeAsync({ latitude, longitude });
      if (reverseGeocode.length > 0) {
        let place = reverseGeocode[0];
        return `${place.name || ''}, ${place.city || place.region || place.country}`;
      }
      return 'Unknown Location';
    } catch (error) {
      console.error('Geocoding Error:', error);
      return 'Location Not Found';
    }
  };

  // Handle user selecting a location
  const handleLocationSelect = async (e) => {
    const { latitude, longitude } = e.nativeEvent.coordinate;
    const placeName = await getPlaceName(latitude, longitude);
    setSelectedMarker({ latitude, longitude });
    setSelectedPlace(placeName);
  };

  // Save selected location and navigate back
  const saveLocation = () => {
    if (selectedPlace) {
      navigation.navigate('AddEvent', { selectedLocation: selectedPlace });
    } else {
      Alert.alert('Error', 'Please select a location first.');
    }
  };

  return (
    <View style={styles.container}>
      {currentLocation ? (
        <MapView
          style={styles.map}
          initialRegion={currentLocation}
          onPress={handleLocationSelect}
        >
          <Marker coordinate={currentLocation} title="You are here" pinColor="blue" />
          {selectedMarker && <Marker coordinate={selectedMarker} title={selectedPlace} pinColor="red" />}
        </MapView>
      ) : (
        <View />
      )}

      {/* Button to get current location */}
      <IconButton
        icon="crosshairs-gps"
        size={30}
        style={styles.gpsButton}
        onPress={getCurrentLocation}
      />

      {/* Save location button */}
      <Button mode="contained" style={styles.saveButton} onPress={saveLocation}>
        Save Location
      </Button>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { flex: 1 },
  gpsButton: {
    position: 'absolute',
    bottom: 100,
    right: 20,
    backgroundColor: 'white',
  },
  saveButton: {
    position: 'absolute',
    bottom: 40,
    left: 20,
    right: 20,
  },
});

export default MapScreen;
