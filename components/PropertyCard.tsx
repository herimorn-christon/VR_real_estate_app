import { View, Text, Image, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { Heart } from 'lucide-react-native';
import { Colors } from '@/constants/Colors';
import { typography } from '@/styles/typography';
import { LinearGradient } from 'expo-linear-gradient';

interface PropertyCardProps {
  id: string;
  imageUrl: string;
  price: string;
  address: string;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  favorite?: boolean;
  onPress: (id: string) => void;
  onFavoritePress?: (id: string) => void;
}

const { width } = Dimensions.get('window');

export default function PropertyCard({
  id,
  imageUrl,
  price,
  address,
  bedrooms,
  bathrooms,
  sqft,
  favorite = false,
  onPress,
  onFavoritePress,
}: PropertyCardProps) {
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => onPress(id)}
      activeOpacity={0.9}
    >
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: imageUrl }}
          style={styles.image}
          resizeMode="cover"
        />
        <LinearGradient
          colors={['transparent', 'rgba(0,0,0,0.7)']}
          style={styles.gradient}
        />
        {onFavoritePress && (
          <TouchableOpacity
            style={styles.favoriteButton}
            onPress={() => onFavoritePress(id)}
          >
            <Heart
              size={24}
              color={favorite ? Colors.error[500] : Colors.white}
              fill={favorite ? Colors.error[500] : 'transparent'}
            />
          </TouchableOpacity>
        )}
        <View style={styles.priceContainer}>
          <Text style={styles.price}>{price}</Text>
        </View>
      </View>

      <View style={styles.detailsContainer}>
        <Text style={[typography.h4, { marginBottom: 4 }]} numberOfLines={1}>
          {address}
        </Text>
        <View style={styles.featuresContainer}>
          <Text style={styles.feature}>{bedrooms} bd</Text>
          <Text style={styles.featureDivider}>•</Text>
          <Text style={styles.feature}>{bathrooms} ba</Text>
          <Text style={styles.featureDivider}>•</Text>
          <Text style={styles.feature}>{sqft.toLocaleString()} sqft</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    width: width - 32,
    backgroundColor: Colors.white,
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 16,
    shadowColor: Colors.neutral[900],
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  imageContainer: {
    width: '100%',
    height: 220,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  gradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 80,
  },
  priceContainer: {
    position: 'absolute',
    bottom: 12,
    left: 12,
  },
  price: {
    fontFamily: 'Inter-Bold',
    fontSize: 22,
    color: Colors.white,
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  favoriteButton: {
    position: 'absolute',
    top: 12,
    right: 12,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  detailsContainer: {
    padding: 16,
  },
  featuresContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  feature: {
    ...typography.bodySmall,
    color: Colors.neutral[600],
  },
  featureDivider: {
    ...typography.bodySmall,
    color: Colors.neutral[400],
    marginHorizontal: 8,
  },
});