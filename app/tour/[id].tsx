import { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform, Dimensions } from 'react-native';
import { useLocalSearchParams, useRouter, Stack } from 'expo-router';
import { WebView } from 'react-native-webview';
import { ArrowLeft, X, Info, PanelRight } from 'lucide-react-native';
import { Colors } from '@/constants/Colors';
import { typography } from '@/styles/typography';
import { getPropertyById } from '@/data/propertyData';

const { width, height } = Dimensions.get('window');

export default function VirtualTourScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const [showInfo, setShowInfo] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const property = getPropertyById(id);

  useEffect(() => {
    // Hide info panel after a few seconds
    const timer = setTimeout(() => {
      setShowInfo(false);
    }, 5000);
    
    return () => clearTimeout(timer);
  }, []);

  if (!property || !property.virtualTourUrl) {
    return (
      <View style={styles.notFoundContainer}>
        <Text style={typography.h2}>Tour Not Available</Text>
        <TouchableOpacity 
          style={styles.backButton} 
          onPress={() => router.back()}
        >
          <Text style={styles.backButtonText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // For web compatibility
  const embeddedTourUrl = Platform.OS === 'web' 
    ? property.virtualTourUrl 
    : property.virtualTourUrl;

  const handleWebViewLoad = () => {
    setIsLoading(false);
  };

  return (
    <View style={styles.container}>
      <Stack.Screen
        options={{
          headerShown: true,
          headerTransparent: true,
          headerTitle: '',
          headerLeft: () => (
            <TouchableOpacity
              style={styles.headerButton}
              onPress={() => router.back()}
            >
              <X size={24} color={Colors.white} />
            </TouchableOpacity>
          ),
          headerRight: () => (
            <TouchableOpacity
              style={styles.headerButton}
              onPress={() => setShowInfo(!showInfo)}
            >
              <Info size={24} color={Colors.white} />
            </TouchableOpacity>
          ),
        }}
      />
      
      <WebView
        source={{ uri: embeddedTourUrl }}
        style={styles.webview}
        onLoad={handleWebViewLoad}
        javaScriptEnabled={true}
        domStorageEnabled={true}
      />

      {isLoading && (
        <View style={styles.loadingContainer}>
          <Text style={typography.body}>Loading virtual tour...</Text>
        </View>
      )}

      {showInfo && (
        <View style={styles.infoPanel}>
          <View style={styles.infoPanelHeader}>
            <PanelRight size={20} color={Colors.primary[700]} />
            <Text style={styles.infoPanelTitle}>Virtual Tour Guide</Text>
            <TouchableOpacity onPress={() => setShowInfo(false)}>
              <X size={20} color={Colors.neutral[600]} />
            </TouchableOpacity>
          </View>
          
          <Text style={[typography.h4, { marginBottom: 8 }]}>{property.title}</Text>
          <Text style={[typography.body, { marginBottom: 16 }]}>
            {property.address}, {property.city}, {property.state}
          </Text>
          
          <Text style={typography.bodySmall}>
            • Use your mouse or finger to navigate the 360° tour
          </Text>
          <Text style={typography.bodySmall}>
            • Click and drag to look around
          </Text>
          <Text style={typography.bodySmall}>
            • Use scroll wheel or pinch to zoom
          </Text>
          <Text style={typography.bodySmall}>
            • Click on hotspots to move between rooms
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.black,
  },
  headerButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 8,
  },
  webview: {
    flex: 1,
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
    borderRadius: 8,
  },
  backButtonText: {
    fontFamily: 'Inter-Medium',
    color: Colors.white,
    fontSize: 16,
  },
  loadingContainer: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.neutral[800],
  },
  infoPanel: {
    position: 'absolute',
    right: 16,
    bottom: 80,
    backgroundColor: Colors.white,
    borderRadius: 8,
    padding: 16,
    width: Math.min(width - 32, 400),
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  infoPanelHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  infoPanelTitle: {
    ...typography.subtitle,
    flex: 1,
    marginLeft: 8,
  },
});