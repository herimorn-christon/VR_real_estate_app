import { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image, Platform } from 'react-native';
import { WebView } from 'react-native-webview';
import { Compass, X, Info } from 'lucide-react-native';
import { Colors } from '@/constants/Colors';
import { typography } from '@/styles/typography';

interface TourProperty {
  id: string;
  title: string;
  address: string;
  price: string;
  description: string;
  image: string;
  tourUrl: string;
}

const tourProperties: TourProperty[] = [
  {
    id: '1',
    title: 'Luxury Waterfront Villa',
    address: '123 Ocean Drive, Miami Beach',
    price: '$4,500,000',
    description: 'Experience this stunning 5-bedroom waterfront villa with panoramic ocean views.',
    image: 'https://images.pexels.com/photos/32870/pexels-photo.jpg',
    tourUrl: 'https://app.cloudpano.com/tours/A7vKYZPFy43',
  },
  {
    id: '2',
    title: 'Modern Downtown Penthouse',
    address: '456 Market Street, San Francisco',
    price: '$3,200,000',
    description: 'Spectacular penthouse with floor-to-ceiling windows and city views.',
    image: 'https://images.pexels.com/photos/1396132/pexels-photo-1396132.jpeg',
    tourUrl: 'https://app.cloudpano.com/tours/FkPMgbQ5Kxq',
  },
  {
    id: '3',
    title: 'Historic Brownstone',
    address: '789 Beacon Street, Boston',
    price: '$2,800,000',
    description: 'Beautifully restored 19th century brownstone with original details.',
    image: 'https://images.pexels.com/photos/1115804/pexels-photo-1115804.jpeg',
    tourUrl: 'https://app.cloudpano.com/tours/gQxKwPL8Mj2',
  },
];

export default function ToursScreen() {
  const [selectedTour, setSelectedTour] = useState<TourProperty | null>(null);
  const [showInfo, setShowInfo] = useState(true);

  if (selectedTour) {
    return (
      <View style={styles.container}>
        <WebView
          source={{ uri: selectedTour.tourUrl }}
          style={styles.webview}
          javaScriptEnabled={true}
        />
        <View style={styles.tourControls}>
          <TouchableOpacity
            style={styles.controlButton}
            onPress={() => setSelectedTour(null)}
          >
            <X size={24} color={Colors.white} />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.controlButton}
            onPress={() => setShowInfo(!showInfo)}
          >
            <Info size={24} color={Colors.white} />
          </TouchableOpacity>
        </View>
        
        {showInfo && (
          <View style={styles.infoPanel}>
            <Text style={typography.h3}>{selectedTour.title}</Text>
            <Text style={[typography.body, styles.infoPanelText]}>
              {selectedTour.address}
            </Text>
            <Text style={[typography.h4, styles.price]}>{selectedTour.price}</Text>
            <View style={styles.controlsGuide}>
              <Text style={styles.guideTitle}>Navigation Controls:</Text>
              <Text style={styles.guideText}>• Click and drag to look around</Text>
              <Text style={styles.guideText}>• Use scroll wheel to zoom</Text>
              <Text style={styles.guideText}>• Click hotspots to move between rooms</Text>
              <Text style={styles.guideText}>• Double-click to enter fullscreen</Text>
            </View>
          </View>
        )}
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={typography.h2}>Virtual Property Tours</Text>
        <Text style={[typography.body, styles.headerText]}>
          Explore these properties in immersive 360° virtual tours
        </Text>
      </View>

      {tourProperties.map((property) => (
        <TouchableOpacity
          key={property.id}
          style={styles.propertyCard}
          onPress={() => setSelectedTour(property)}
        >
          <Image source={{ uri: property.image }} style={styles.propertyImage} />
          <View style={styles.tourOverlay}>
            <Compass size={32} color={Colors.white} />
            <Text style={styles.tourText}>START 360° TOUR</Text>
          </View>
          <View style={styles.propertyInfo}>
            <Text style={typography.h3}>{property.title}</Text>
            <Text style={[typography.body, styles.address]}>{property.address}</Text>
            <Text style={styles.price}>{property.price}</Text>
            <Text style={[typography.bodySmall, styles.description]}>
              {property.description}
            </Text>
            <TouchableOpacity
              style={styles.startButton}
              onPress={() => setSelectedTour(property)}
            >
              <Compass size={20} color={Colors.white} />
              <Text style={styles.startButtonText}>Start Virtual Tour</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.neutral[50],
  },
  header: {
    padding: 16,
    backgroundColor: Colors.white,
    borderBottomWidth: 1,
    borderBottomColor: Colors.neutral[200],
  },
  headerText: {
    color: Colors.neutral[600],
    marginTop: 4,
  },
  webview: {
    flex: 1,
  },
  propertyCard: {
    margin: 16,
    backgroundColor: Colors.white,
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: Colors.neutral[900],
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  propertyImage: {
    width: '100%',
    height: 240,
  },
  tourOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 240,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  tourText: {
    color: Colors.white,
    fontSize: 16,
    fontFamily: 'Inter-Bold',
    marginTop: 12,
    letterSpacing: 1,
  },
  propertyInfo: {
    padding: 16,
  },
  address: {
    color: Colors.neutral[600],
    marginTop: 4,
  },
  price: {
    ...typography.h4,
    color: Colors.primary[700],
    marginTop: 8,
  },
  description: {
    marginTop: 8,
    marginBottom: 16,
    color: Colors.neutral[600],
  },
  startButton: {
    backgroundColor: Colors.primary[700],
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  startButtonText: {
    color: Colors.white,
    ...typography.button,
    marginLeft: 8,
  },
  tourControls: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 48 : 24,
    right: 16,
    flexDirection: 'row',
  },
  controlButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
  infoPanel: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 32,
    backgroundColor: 'rgba(0,0,0,0.8)',
    padding: 16,
    borderRadius: 12,
  },
  infoPanelText: {
    color: Colors.neutral[300],
    marginTop: 4,
  },
  controlsGuide: {
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: Colors.neutral[700],
  },
  guideTitle: {
    ...typography.subtitle,
    color: Colors.white,
    marginBottom: 8,
  },
  guideText: {
    ...typography.bodySmall,
    color: Colors.neutral[300],
    marginBottom: 4,
  },
});