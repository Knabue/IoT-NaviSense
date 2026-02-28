import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES } from '../constants/theme';

type DeviceLocationProps = {
  building: string;
  address: string;
};

export default function DeviceLocation({ building, address }: DeviceLocationProps) {
  return (
    <View style={[styles.card, SHADOWS.small]}>
      <View style={styles.row}>
        <Ionicons name="location" size={18} color={COLORS.primary} />
        <View>
          <Text style={styles.label}>Device Location</Text>
          <Text style={styles.building}>{building}</Text>
          <Text style={styles.address}>{address}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 14,
    marginBottom: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  label: {
    color: COLORS.textSecondary,
    fontSize: SIZES.xs,
    marginBottom: 2,
  },
  building: {
    color: COLORS.text,
    fontSize: SIZES.md,
    fontWeight: '600',
  },
  address: {
    color: COLORS.textSecondary,
    fontSize: SIZES.xs,
    marginTop: 2,
  },
});