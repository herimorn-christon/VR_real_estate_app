import { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, Dimensions } from 'react-native';
import { useLocalSearchParams, useRouter, Stack } from 'expo-router';
import { Heart, ArrowLeft, Map, Share2, Camera, Compass, Bed, Bath, Grid2x2 as Grid, Calendar } from 'lucide-react-native';
import { Colors } from '@/constants/Colors';
import { typography } from '@/styles/typography';
import { getPropertyById } from '@/data/propertyData';

const { width } = Dimensions.get('window');

export default function PropertyDetails() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const [isFavorite, setIsFavorite] = useState(false);
  
  const property = getPropertyById(id);
  
  if (!property) {
    return (
      <View style={styles.notFoundContainer}>
        <Text style={typography.h2}>Property Not Found</Text>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backButtonText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const handleFavoriteToggle = () => {
    setIsFavorite(!isFavorite);
  };

  const handleVirtualTour = () => {
    if (property.virtualTourUrl) {
      router.push(`/tour/${property.id}`);
    }
  };

  const handleARVisualize = () => {
    router.push('/(tabs)/ar-visualize');
  };

  const handleViewOnMap = () => {
    router.push(`/map?lat=${property.latitude}&lng=${property.longitude}`);
  };

  return (
    <>
      <Stack.Screen
        options={{
          headerShown: true,
          headerTitle: '',
          headerTransparent: true,
          headerLeft: () => (
            <TouchableOpacity
              style={styles.headerButton}
              onPress={() => router.back()}
            >
              <ArrowLeft size={24} color={Colors.white} />
            </TouchableOpacity>
          ),
          headerRight: () => (
            <View style={styles.headerRightButtons}>
              <TouchableOpacity style={styles.headerButton} onPress={() => {}}>
                <Share2 size={24} color={Colors.white} />
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.headerButton}
                onPress={handleFavoriteToggle}
              >
                <Heart
                  size={24}
                  color={Colors.white}
                  fill={isFavorite ? Colors.error[500] : 'transparent'}
                />
              </TouchableOpacity>
            </View>
          ),
        }}
      />
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Property Images Carousel */}
        <ScrollView
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
        >
          {property.images.map((image, index) => (
            <Image
              key={index}
              source={{ uri: image }}
              style={styles.propertyImage}
              resizeMode="cover"
            />
          ))}
        </ScrollView>
        
        {/* Property Details */}
        <View style={styles.detailsContainer}>
          <Text style={typography.h2}>{property.title}</Text>
          <Text style={[typography.body, { marginTop: 4 }]}>
            {property.address}, {property.city}, {property.state} {property.zipCode}
          </Text>
          <Text style={[typography.h3, { marginTop: 12, color: Colors.primary[700] }]}>
            {property.formattedPrice}
          </Text>
          
          <View style={styles.featuresContainer}>
            <View style={styles.featureItem}>
              <Bed size={24} color={Colors.neutral[700]} />
              <Text style={styles.featureText}>{property.bedrooms} Beds</Text>
            </View>
            <View style={styles.featureItem}>
              <Bath size={24} color={Colors.neutral[700]} />
              <Text style={styles.featureText}>{property.bathrooms} Baths</Text>
            </View>
            <View style={styles.featureItem}>
              <Grid size={24} color={Colors.neutral[700]} />
              <Text style={styles.featureText}>{property.sqft.toLocaleString()} sqft</Text>
            </View>
            <View style={styles.featureItem}>
              <Calendar size={24} color={Colors.neutral[700]} />
              <Text style={styles.featureText}>Built {property.yearBuilt}</Text>
            </View>
          </View>
          
          <View style={styles.actionButtonsContainer}>
            {property.virtualTourUrl && (
              <TouchableOpacity
                style={[styles.actionButton, { backgroundColor: Colors.primary[700] }]}
                onPress={handleVirtualTour}
              >
                <Compass size={20} color={Colors.white} />
                <Text style={styles.actionButtonText}>Virtual Tour</Text>
              </TouchableOpacity>
            )}
            <TouchableOpacity
              style={[styles.actionButton, { backgroundColor: Colors.accent[500] }]}
              onPress={handleARVisualize}
            >
              <Camera size={20} color={Colors.white} />
              <Text style={styles.actionButtonText}>AR Visualize</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.actionButton, { backgroundColor: Colors.neutral[700] }]}
              onPress={handleViewOnMap}
            >
              <Map size={20} color={Colors.white} />
              <Text style={styles.actionButtonText}>View Map</Text>
            </TouchableOpacity>
          </View>
          
          <View style={styles.section}>
            <Text style={typography.h3}>About This Home</Text>
            <Text style={[typography.body, { marginTop: 8 }]}>
              {property.description}
            </Text>
          </View>
          
          <View style={styles.section}>
            <Text style={typography.h3}>Features & Amenities</Text>
            <View style={styles.featuresList}>
              {property.features.map((feature, index) => (
                <View key={index} style={styles.featureListItem}>
                  <View style={styles.featureDot} />
                  <Text style={styles.featureListText}>{feature}</Text>
                </View>
              ))}
            </View>
          </View>
          
          <View style={styles.section}>
            <Text style={typography.h3}>Nearby Amenities</Text>
            <View style={styles.nearbyContainer}>
              {property.nearbyAmenities.map((amenity, index) => (
                <View key={index} style={styles.nearbyItem}>
                  <Text style={styles.nearbyName}>{amenity.name}</Text>
                  <View style={styles.nearbyDetails}>
                    <Text style={styles.nearbyType}>{amenity.type}</Text>
                    <Text style={styles.nearbyDistance}>{amenity.distance}</Text>
                  </View>
                </View>
              ))}
            </View>
            {property.walkScore && (
              <View style={styles.walkScoreContainer}>
                <Text style={styles.walkScoreTitle}>Walk Score®</Text>
                <View style={styles.walkScoreValue}>
                  <Text style={styles.walkScoreNumber}>{property.walkScore}</Text>
                  <Text style={styles.walkScoreDescription}>
                    {property.walkScore > 90 ? 'Walker\'s Paradise' : 
                     property.walkScore > 70 ? 'Very Walkable' : 
                     property.walkScore > 50 ? 'Somewhat Walkable' : 'Car-Dependent'}
                  </Text>
                </View>
              </View>
            )}
          </View>
          
          <View style={styles.contactContainer}>
            <Text style={[typography.h4, { textAlign: 'center' }]}>
              Interested in this property?
            </Text>
            <TouchableOpacity style={styles.contactButton}>
              <Text style={styles.contactButtonText}>Contact Agent</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  propertyImage: {
    width: width,
    height: 300,
  },
  headerButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 4,
  },
  headerRightButtons: {
    flexDirection: 'row',
  },
  notFoundContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  backButton: {
    marginTop: 16,
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: Colors.primary[700],
    borderRadius: 4,
  },
  backButtonText: {
    fontFamily: 'Inter-Medium',
    color: Colors.white,
    fontSize: 16,
  },
  detailsContainer: {
    padding: 24,
  },
  featuresContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.neutral[200],
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '50%',
    marginBottom: 8,
  },
  featureText: {
    ...typography.body,
    marginLeft: 8,
  },
  actionButtonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 24,
    marginBottom: 24,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRadius: 8,
    marginHorizontal: 4,
  },
  actionButtonText: {
    ...typography.button,
    color: Colors.white,
    marginLeft: 8,
    fontSize: 14,
  },
  section: {
    marginBottom: 24,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: Colors.neutral[200],
  },
  featuresList: {
    marginTop: 8,
  },
  featureListItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  featureDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.primary[700],
    marginRight: 8,
  },
  featureListText: {
    ...typography.body,
  },
  nearbyContainer: {
    marginTop: 8,
  },
  nearbyItem: {
    marginBottom: 12,
  },
  nearbyName: {
    ...typography.subtitle,
    marginBottom: 2,
  },
  nearbyDetails: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  nearbyType: {
    ...typography.bodySmall,
    color: Colors.neutral[500],
    marginRight: 8,
    textTransform: 'capitalize',
  },
  nearbyDistance: {
    ...typography.bodySmall,
    color: Colors.neutral[500],
  },
  walkScoreContainer: {
    backgroundColor: Colors.neutral[100],
    borderRadius: 8,
    padding: 16,
    marginTop: 16,
  },
  walkScoreTitle: {
    ...typography.subtitle,
    marginBottom: 8,
  },
  walkScoreValue: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  walkScoreNumber: {
    ...typography.h3,
    color: Colors.primary[700],
    marginRight: 8,
  },
  walkScoreDescription: {
    ...typography.body,
  },
  contactContainer: {
    marginTop: 16,
    padding: 16,
    backgroundColor: Colors.neutral[50],
    borderRadius: 8,
  },
  contactButton: {
    backgroundColor: Colors.primary[700],
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 16,
  },
  contactButtonText: {
    ...typography.button,
    color: Colors.white,
  },
});