import { useState } from 'react';
import { StyleSheet, View, Text, TextInput, TouchableOpacity, ScrollView, Dimensions } from 'react-native';
import MapView, { Marker, Callout } from 'react-native-maps';

const locations = [
  { id: 1, name: 'Male Hostel 1', category: 'Residential', description: 'Male student accommodation zone 1', latitude: 7.415271, longitude: 4.971606 },
  { id: 2, name: 'Male Hostel 2', category: 'Residential', description: 'Male student accommodation zone 2', latitude: 7.416109, longitude: 4.972076 },
  { id: 3, name: 'Male Hostel 4', category: 'Residential', description: 'Male student accommodation zone 4', latitude: 7.417948, longitude: 4.972246 },
  { id: 4, name: 'Female Hostel 1', category: 'Residential', description: 'Female student accommodation zone 1', latitude: 7.414309, longitude: 4.973185 },
  { id: 5, name: 'Female Hostel 2', category: 'Residential', description: 'Female student accommodation zone 2', latitude: 7.415639, longitude: 4.974028 },
  { id: 6, name: 'Female Hostel 3', category: 'Residential', description: 'Female student accommodation zone 3', latitude: 7.414683, longitude: 4.974164 },
  { id: 7, name: 'Female Hostel 4', category: 'Residential', description: 'Female student accommodation zone 4', latitude: 7.417068, longitude: 4.974563 },
  { id: 8, name: 'Chapel', category: 'Worship', description: 'Main place of worship and campus landmark', latitude: 7.414480, longitude: 4.971265 },
  { id: 9, name: 'Medical Centre', category: 'Health', description: 'Healthcare services for students and staff', latitude: 7.415647, longitude: 4.973587 },
  { id: 10, name: 'Shopping Mall', category: 'Commercial', description: 'Shopping and commercial services on campus', latitude: 7.415615, longitude: 4.971031 },
  { id: 11, name: 'GTB Branch', category: 'Commercial', description: 'Guaranty Trust Bank campus branch', latitude: 7.415431, longitude: 4.971265 },
  { id: 12, name: 'UBA Branch', category: 'Commercial', description: 'United Bank for Africa campus branch', latitude: 7.414931, longitude: 4.971991 },
  { id: 13, name: 'Football Field', category: 'Recreation', description: 'Main football field and sports ground', latitude: 7.416167, longitude: 4.970818 },
  { id: 14, name: 'Basketball Court', category: 'Recreation', description: 'Outdoor basketball court', latitude: 7.414763, longitude: 4.973613 },
  { id: 15, name: 'Lawn Tennis Court', category: 'Recreation', description: 'Lawn tennis playing court', latitude: 7.414822, longitude: 4.972806 },
  { id: 16, name: 'Volleyball Court', category: 'Recreation', description: 'Outdoor volleyball court', latitude: 7.414763, longitude: 4.973763 },
  { id: 17, name: 'Bakery', category: 'Industrial', description: 'University bakery and food production', latitude: 7.414173, longitude: 4.973755 },
  { id: 18, name: 'Water Factory', category: 'Industrial', description: 'Water production and supply facility', latitude: 7.414168, longitude: 4.973587 },
  { id: 19, name: 'College of Agricultural & Natural Science', category: 'Academic', description: 'College of Agricultural and Natural Sciences', latitude: 7.417286, longitude: 4.969349 },
  { id: 20, name: 'College of Management & Social Science', category: 'Academic', description: 'College of Management and Social Sciences', latitude: 7.417168, longitude: 4.969530 },
  { id: 21, name: 'College of Environmental Science', category: 'Academic', description: 'College of Environmental Sciences', latitude: 7.417768, longitude: 4.968842 },
];

const CATEGORY_COLORS = {
  Residential: '#1A73E8',
  Worship: '#0D47A1',
  Health: '#1565C0',
  Commercial: '#1976D2',
  Recreation: '#1E88E5',
  Industrial: '#2196F3',
  Academic: '#0D1B2A',
};

export default function HomeScreen() {
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);
  const [mapRef, setMapRef] = useState(null);

  const filtered = locations.filter(l =>
    l.name.toLowerCase().includes(search.toLowerCase()) ||
    l.category.toLowerCase().includes(search.toLowerCase())
  );

  const handleSelect = (location) => {
    setSelected(location);
    setSearch('');
    if (mapRef) {
      mapRef.animateToRegion({
        latitude: location.latitude,
        longitude: location.longitude,
        latitudeDelta: 0.002,
        longitudeDelta: 0.002,
      }, 1000);
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>🗺️ JABU Navigator</Text>
        <Text style={styles.headerSub}>Joseph Ayo Babalola University</Text>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="🔍  Search buildings, facilities..."
          placeholderTextColor="#90CAF9"
          value={search}
          onChangeText={setSearch}
        />
      </View>

      {/* Search Results Dropdown */}
      {search.length > 0 && (
        <ScrollView style={styles.dropdown}>
          {filtered.length > 0 ? filtered.map(item => (
            <TouchableOpacity key={item.id} style={styles.dropdownItem} onPress={() => handleSelect(item)}>
              <Text style={styles.dropdownName}>{item.name}</Text>
              <Text style={styles.dropdownCategory}>{item.category}</Text>
            </TouchableOpacity>
          )) : (
            <View style={styles.dropdownItem}>
              <Text style={styles.dropdownName}>No location found</Text>
            </View>
          )}
        </ScrollView>
      )}

      {/* Map */}
      <MapView
        ref={ref => setMapRef(ref)}
        style={styles.map}
        initialRegion={{
          latitude: 7.415700,
          longitude: 4.972000,
          latitudeDelta: 0.008,
          longitudeDelta: 0.008,
        }}
      >
        {locations.map(location => (
          <Marker
            key={location.id}
            coordinate={{ latitude: location.latitude, longitude: location.longitude }}
            pinColor={CATEGORY_COLORS[location.category] || '#1A73E8'}
            onPress={() => setSelected(location)}
          >
            <Callout>
              <View style={styles.callout}>
                <Text style={styles.calloutTitle}>{location.name}</Text>
                <Text style={styles.calloutCategory}>{location.category}</Text>
                <Text style={styles.calloutDesc}>{location.description}</Text>
              </View>
            </Callout>
          </Marker>
        ))}
      </MapView>

      {/* Selected Building Card */}
      {selected && (
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>{selected.name}</Text>
            <TouchableOpacity onPress={() => setSelected(null)}>
              <Text style={styles.cardClose}>✕</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.categoryBadge}>
            <Text style={styles.categoryText}>{selected.category}</Text>
          </View>
          <Text style={styles.cardDesc}>{selected.description}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0D1B2A' },
  header: { backgroundColor: '#1A73E8', paddingTop: 50, paddingBottom: 15, paddingHorizontal: 20, alignItems: 'center' },
  headerTitle: { color: '#FFFFFF', fontSize: 22, fontWeight: 'bold', letterSpacing: 1 },
  headerSub: { color: '#E8F0FE', fontSize: 12, marginTop: 2 },
  searchContainer: { backgroundColor: '#1A73E8', paddingHorizontal: 15, paddingBottom: 12 },
  searchInput: { backgroundColor: '#0D47A1', borderRadius: 25, paddingHorizontal: 20, paddingVertical: 10, color: '#FFFFFF', fontSize: 14 },
  dropdown: { position: 'absolute', top: 130, left: 15, right: 15, backgroundColor: '#FFFFFF', borderRadius: 10, maxHeight: 200, zIndex: 999, elevation: 5 },
  dropdownItem: { padding: 12, borderBottomWidth: 1, borderBottomColor: '#E8F0FE' },
  dropdownName: { fontSize: 14, fontWeight: 'bold', color: '#0D1B2A' },
  dropdownCategory: { fontSize: 12, color: '#1A73E8', marginTop: 2 },
  map: { flex: 1 },
  callout: { width: 180, padding: 8 },
  calloutTitle: { fontSize: 13, fontWeight: 'bold', color: '#0D1B2A' },
  calloutCategory: { fontSize: 11, color: '#1A73E8', marginTop: 2 },
  calloutDesc: { fontSize: 11, color: '#555', marginTop: 4 },
  card: { position: 'absolute', bottom: 20, left: 15, right: 15, backgroundColor: '#FFFFFF', borderRadius: 15, padding: 15, elevation: 8 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  cardTitle: { fontSize: 16, fontWeight: 'bold', color: '#0D1B2A', flex: 1 },
  cardClose: { fontSize: 18, color: '#1A73E8', fontWeight: 'bold' },
  categoryBadge: { backgroundColor: '#E8F0FE', borderRadius: 20, paddingHorizontal: 12, paddingVertical: 4, alignSelf: 'flex-start', marginTop: 6 },
  categoryText: { color: '#1A73E8', fontSize: 12, fontWeight: 'bold' },
  cardDesc: { fontSize: 13, color: '#555', marginTop: 8, lineHeight: 20 },
});