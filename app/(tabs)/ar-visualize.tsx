import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import { Camera as LucideCamera } from 'lucide-react-native';
import { CameraView, CameraType, useCameraPermissions } from 'expo-camera';
import { Colors } from '@/constants/Colors';
import { typography } from '@/styles/typography';

export default function ARVisualizeScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const [cameraActive, setCameraActive] = useState(false);
  const [facing, setFacing] = useState<CameraType>('back');

  const handleStartAR = async () => {
    if (!permission?.granted) {
      await requestPermission();
    }
    setCameraActive(true);
  };

  // Sample furniture item for demonstration
  const sampleFurniture = {
    name: 'Modern Sofa',
    dimensions: '84" x 36" x 32"',
    price: '$999',
    model: 'https://models.example.com/sofa.glb' // This would be a real 3D model URL in production
  };

  if (!permission) {
    return <View />;
  }

  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text style={typography.body}>We need camera permission for AR features</Text>
        <TouchableOpacity style={styles.button} onPress={requestPermission}>
          <Text style={styles.buttonText}>Grant Permission</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {cameraActive ? (
        <CameraView style={styles.camera} facing={facing}>
          <View style={styles.overlay}>
            <Text style={styles.overlayText}>
              Point your camera at an empty space
            </Text>
            {/* AR placement guides */}
            <View style={styles.placementGuide}>
              <View style={styles.crosshair} />
            </View>
            {/* Furniture preview */}
            <View style={styles.furnitureInfo}>
              <Text style={styles.furnitureName}>{sampleFurniture.name}</Text>
              <Text style={styles.furnitureDetails}>
                Size: {sampleFurniture.dimensions}
              </Text>
              <Text style={styles.furniturePrice}>{sampleFurniture.price}</Text>
            </View>
          </View>
        </CameraView>
      ) : (
        <View style={styles.startContainer}>
          <LucideCamera size={48} color={Colors.primary[700]} />
          <Text style={[typography.h3, styles.startTitle]}>
            AR Furniture Visualization
          </Text>
          <Text style={[typography.body, styles.startDescription]}>
            See how furniture will look in your space before buying
          </Text>
          <TouchableOpacity style={styles.startButton} onPress={handleStartAR}>
            <Text style={styles.startButtonText}>Start AR Experience</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.neutral[50],
  },
  camera: {
    flex: 1,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
  },
  overlayText: {
    color: Colors.white,
    backgroundColor: 'rgba(0,0,0,0.7)',
    padding: 12,
    borderRadius: 8,
    marginBottom: 20,
    ...typography.body,
  },
  placementGuide: {
    width: 200,
    height: 200,
    borderWidth: 2,
    borderColor: Colors.primary[500],
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  crosshair: {
    width: 20,
    height: 20,
    borderWidth: 2,
    borderColor: Colors.primary[500],
    borderRadius: 10,
  },
  furnitureInfo: {
    position: 'absolute',
    bottom: 40,
    left: 20,
    right: 20,
    backgroundColor: 'rgba(0,0,0,0.8)',
    padding: 16,
    borderRadius: 8,
  },
  furnitureName: {
    color: Colors.white,
    ...typography.h4,
    marginBottom: 4,
  },
  furnitureDetails: {
    color: Colors.neutral[300],
    ...typography.bodySmall,
    marginBottom: 4,
  },
  furniturePrice: {
    color: Colors.primary[300],
    ...typography.subtitle,
  },
  startContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  startTitle: {
    marginTop: 16,
    marginBottom: 8,
    textAlign: 'center',
  },
  startDescription: {
    textAlign: 'center',
    marginBottom: 24,
    color: Colors.neutral[600],
  },
  startButton: {
    backgroundColor: Colors.primary[700],
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  startButtonText: {
    color: Colors.white,
    ...typography.button,
  },
  button: {
    backgroundColor: Colors.primary[700],
    padding: 12,
    borderRadius: 8,
    marginTop: 16,
  },
  buttonText: {
    color: Colors.white,
    ...typography.button,
  },
});