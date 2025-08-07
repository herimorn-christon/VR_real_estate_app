import { useState } from 'react';
import { ScrollView, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { SlidersHorizontal } from 'lucide-react-native';
import { Colors } from '@/constants/Colors';

interface FilterOption {
  label: string;
  value: string;
}

interface FilterBarProps {
  onFilterPress: () => void;
}

const priceOptions: FilterOption[] = [
  { label: 'Any Price', value: 'any' },
  { label: '< $500k', value: '<500000' },
  { label: '$500k-$1M', value: '500000-1000000' },
  { label: '$1M-$2M', value: '1000000-2000000' },
  { label: '$2M+', value: '>2000000' },
];

const typeOptions: FilterOption[] = [
  { label: 'All Types', value: 'all' },
  { label: 'House', value: 'house' },
  { label: 'Condo', value: 'condo' },
  { label: 'Apartment', value: 'apartment' },
  { label: 'Townhouse', value: 'townhouse' },
];

const bedroomOptions: FilterOption[] = [
  { label: 'Any', value: 'any' },
  { label: '1+', value: '1+' },
  { label: '2+', value: '2+' },
  { label: '3+', value: '3+' },
  { label: '4+', value: '4+' },
];

export default function FilterBar({ onFilterPress }: FilterBarProps) {
  const [selectedPrice, setSelectedPrice] = useState('any');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedBedrooms, setSelectedBedrooms] = useState('any');

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.filterButton} onPress={onFilterPress}>
        <SlidersHorizontal size={20} color={Colors.neutral[700]} />
        <Text style={styles.filterButtonText}>Filters</Text>
      </TouchableOpacity>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.filterSection}>
          <Text style={styles.filterLabel}>Price</Text>
          <View style={styles.chipContainer}>
            {priceOptions.map((option) => (
              <TouchableOpacity
                key={option.value}
                style={[
                  styles.chip,
                  selectedPrice === option.value && styles.chipSelected,
                ]}
                onPress={() => setSelectedPrice(option.value)}
              >
                <Text
                  style={[
                    styles.chipText,
                    selectedPrice === option.value && styles.chipTextSelected,
                  ]}
                >
                  {option.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.filterSection}>
          <Text style={styles.filterLabel}>Property Type</Text>
          <View style={styles.chipContainer}>
            {typeOptions.map((option) => (
              <TouchableOpacity
                key={option.value}
                style={[
                  styles.chip,
                  selectedType === option.value && styles.chipSelected,
                ]}
                onPress={() => setSelectedType(option.value)}
              >
                <Text
                  style={[
                    styles.chipText,
                    selectedType === option.value && styles.chipTextSelected,
                  ]}
                >
                  {option.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.filterSection}>
          <Text style={styles.filterLabel}>Bedrooms</Text>
          <View style={styles.chipContainer}>
            {bedroomOptions.map((option) => (
              <TouchableOpacity
                key={option.value}
                style={[
                  styles.chip,
                  selectedBedrooms === option.value && styles.chipSelected,
                ]}
                onPress={() => setSelectedBedrooms(option.value)}
              >
                <Text
                  style={[
                    styles.chipText,
                    selectedBedrooms === option.value && styles.chipTextSelected,
                  ]}
                >
                  {option.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.white,
    borderBottomWidth: 1,
    borderBottomColor: Colors.neutral[200],
    paddingVertical: 8,
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  filterButtonText: {
    fontFamily: 'Inter-Medium',
    fontSize: 14,
    color: Colors.neutral[700],
    marginLeft: 4,
  },
  scrollContent: {
    paddingLeft: 16,
    paddingRight: 24,
  },
  filterSection: {
    marginRight: 24,
    marginBottom: 8,
  },
  filterLabel: {
    fontFamily: 'Inter-Medium',
    fontSize: 14,
    color: Colors.neutral[700],
    marginBottom: 8,
  },
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: Colors.neutral[100],
    marginRight: 8,
    marginBottom: 8,
  },
  chipSelected: {
    backgroundColor: Colors.primary[700],
  },
  chipText: {
    fontFamily: 'Inter-Medium',
    fontSize: 12,
    color: Colors.neutral[700],
  },
  chipTextSelected: {
    color: Colors.white,
  },
});