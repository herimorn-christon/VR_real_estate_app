import { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { HeartOff } from 'lucide-react-native';
import { Colors } from '@/constants/Colors';
import { typography } from '@/styles/typography';
import PropertyCard from '@/components/PropertyCard';
import { Property, getPropertyById } from '@/data/propertyData';

export default function SavedScreen() {
  const router = useRouter();
  const [savedProperties, setSavedProperties] = useState<Property[]>([]);
  
  // Simulate saved properties (would normally be stored in AsyncStorage or similar)
  useEffect(() => {
    // Mock saved property IDs
    const mockSavedIds = ['1', '3'];
    
    // Get property objects from IDs
    const properties = mockSavedIds
      .map(id => getPropertyById(id))
      .filter((p): p is Property => p !== undefined);
    
    setSavedProperties(properties);
  }, []);

  const handlePropertyPress = (id: string) => {
    router.push(`/property/${id}`);
  };

  const handleRemoveSaved = (id: string) => {
    setSavedProperties(prev => prev.filter(property => property.id !== id));
  };

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <View style={styles.emptyIconContainer}>
        <HeartOff size={48} color={Colors.neutral[400]} />
      </View>
      <Text style={[typography.h3, { textAlign: 'center' }]}>No Saved Properties</Text>
      <Text style={[typography.body, { textAlign: 'center', marginTop: 8, marginBottom: 24 }]}>
        Properties you save will appear here for easy access
      </Text>
      <TouchableOpacity
        style={styles.browseButton}
        onPress={() => router.push('/')}
      >
        <Text style={styles.browseButtonText}>Browse Properties</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={savedProperties}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.cardContainer}>
            <PropertyCard
              id={item.id}
              imageUrl={item.images[0]}
              price={item.formattedPrice}
              address={`${item.address}, ${item.city}`}
              bedrooms={item.bedrooms}
              bathrooms={item.bathrooms}
              sqft={item.sqft}
              favorite={true}
              onPress={handlePropertyPress}
              onFavoritePress={handleRemoveSaved}
            />
          </View>
        )}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={renderEmptyState}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.neutral[50],
  },
  listContent: {
    padding: 16,
    flexGrow: 1,
  },
  cardContainer: {
    marginBottom: 16,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    minHeight: 400,
  },
  emptyIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.neutral[100],
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  browseButton: {
    backgroundColor: Colors.primary[700],
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  browseButtonText: {
    fontFamily: 'Inter-Medium',
    fontSize: 16,
    color: Colors.white,
  },
});