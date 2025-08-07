import { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { Search, MapPin } from 'lucide-react-native';
import { Colors } from '@/constants/Colors';
import { typography } from '@/styles/typography';
import PropertyCard from '@/components/PropertyCard';
import FilterBar from '@/components/FilterBar';
import { properties, getFeaturedProperties } from '@/data/propertyData';

export default function DiscoverScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [favorites, setFavorites] = useState<string[]>([]);
  const featuredProperties = getFeaturedProperties();

  const handlePropertyPress = (id: string) => {
    // Navigate to property details
    router.push(`/property/${id}`);
  };

  const handleFavoritePress = (id: string) => {
    setFavorites((prev) => {
      if (prev.includes(id)) {
        return prev.filter((itemId) => itemId !== id);
      } else {
        return [...prev, id];
      }
    });
  };

  const handleFilterPress = () => {
    // Open filter modal or navigate to filter screen
    console.log('Open filters');
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.searchContainer}>
        <TouchableOpacity style={styles.searchBar} activeOpacity={0.8}>
          <Search size={20} color={Colors.neutral[500]} />
          <Text style={styles.searchPlaceholder}>Search by location or address</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.locationButton} activeOpacity={0.8}>
          <MapPin size={20} color={Colors.primary[700]} />
        </TouchableOpacity>
      </View>

      <FilterBar onFilterPress={handleFilterPress} />

      <View style={styles.featuredSection}>
        <Text style={typography.h3}>Featured Properties</Text>
        <FlatList
          data={featuredProperties}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.featuredList}
          renderItem={({ item }) => (
            <View style={styles.featuredItem}>
              <PropertyCard
                id={item.id}
                imageUrl={item.images[0]}
                price={item.formattedPrice}
                address={`${item.address}, ${item.city}`}
                bedrooms={item.bedrooms}
                bathrooms={item.bathrooms}
                sqft={item.sqft}
                favorite={favorites.includes(item.id)}
                onPress={handlePropertyPress}
                onFavoritePress={handleFavoritePress}
              />
            </View>
          )}
        />
      </View>

      <View style={styles.section}>
        <Text style={typography.h3}>New Listings</Text>
        <View style={styles.propertyList}>
          {properties.map((property) => (
            <PropertyCard
              key={property.id}
              id={property.id}
              imageUrl={property.images[0]}
              price={property.formattedPrice}
              address={`${property.address}, ${property.city}`}
              bedrooms={property.bedrooms}
              bathrooms={property.bathrooms}
              sqft={property.sqft}
              favorite={favorites.includes(property.id)}
              onPress={handlePropertyPress}
              onFavoritePress={handleFavoritePress}
            />
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.neutral[50],
  },
  searchContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: Colors.white,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.neutral[100],
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    marginRight: 8,
  },
  searchPlaceholder: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: Colors.neutral[500],
    marginLeft: 8,
  },
  locationButton: {
    backgroundColor: Colors.neutral[100],
    width: 44,
    height: 44,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  featuredSection: {
    padding: 16,
  },
  featuredList: {
    paddingTop: 8,
    paddingBottom: 8,
  },
  featuredItem: {
    marginRight: 16,
  },
  section: {
    padding: 16,
    marginBottom: 16,
  },
  propertyList: {
    marginTop: 16,
  },
});