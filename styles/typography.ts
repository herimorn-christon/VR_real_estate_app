import { StyleSheet } from 'react-native';
import { Colors } from '@/constants/Colors';

export const typography = StyleSheet.create({
  h1: {
    fontFamily: 'Inter-Bold',
    fontSize: 32,
    lineHeight: 38,
    color: Colors.neutral[800],
    marginBottom: 16,
  },
  h2: {
    fontFamily: 'Inter-Bold',
    fontSize: 24,
    lineHeight: 29,
    color: Colors.neutral[800],
    marginBottom: 12,
  },
  h3: {
    fontFamily: 'Inter-Bold',
    fontSize: 20,
    lineHeight: 24,
    color: Colors.neutral[800],
    marginBottom: 8,
  },
  h4: {
    fontFamily: 'Inter-Medium',
    fontSize: 18,
    lineHeight: 22,
    color: Colors.neutral[800],
    marginBottom: 8,
  },
  subtitle: {
    fontFamily: 'Inter-Medium',
    fontSize: 16,
    lineHeight: 20,
    color: Colors.neutral[600],
    marginBottom: 8,
  },
  body: {
    fontFamily: 'Inter-Regular',
    fontSize: 16,
    lineHeight: 24,
    color: Colors.neutral[700],
  },
  bodySmall: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    lineHeight: 21,
    color: Colors.neutral[600],
  },
  caption: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    lineHeight: 16,
    color: Colors.neutral[500],
  },
  button: {
    fontFamily: 'Inter-Medium',
    fontSize: 16,
    lineHeight: 20,
    textAlign: 'center',
  },
});