import { View, Text, StyleSheet } from 'react-native';
import { useLocalSearchParams, Stack, useRouter } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';
import { WebView } from 'react-native-webview';
import { Colors } from '@/constants/Colors';

export default function MapScreen() {
  const { lat, lng } = useLocalSearchParams<{ lat: string; lng: string }>();
  const router = useRouter();
  
  // Format Google Maps URL
  const mapUrl = `https://maps.google.com/maps?q=${lat},${lng}&z=15&output=embed`;

  return (
    <View style={styles.container}>
      <Stack.Screen
        options={{
          title: 'Property Location',
          headerLeft: () => (
            <ArrowLeft
              size={24}
              color={Colors.neutral[700]}
              onPress={() => router.back()}
              style={{ marginLeft: 8 }}
            />
          ),
        }}
      />
      <WebView
        source={{ uri: mapUrl }}
        style={styles.map}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  map: {
    flex: 1,
  },
});