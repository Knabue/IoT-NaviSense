import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES } from '../constants/theme';

type StatusType = 'smoke' | 'fire';

type StatusCardProps = {
  type: StatusType;
  status: string;
  updated: string;
  style?: ViewStyle;
};

const config: Record<StatusType, { bgColor: string; icon: React.ComponentProps<typeof Ionicons>['name']; label: string }> = {
  smoke: {
    bgColor: COLORS.success,
    icon: 'cloud',
    label: 'Smoke Detection',
  },
  fire: {
    bgColor: COLORS.infoLight,
    icon: 'flame',
    label: 'Fire Detection',
  },
};

export default function StatusCard({ type, status, updated, style }: StatusCardProps) {
  const { bgColor, icon, label } = config[type] ?? config.smoke;

  return (
    <View style={[styles.card, { backgroundColor: bgColor }, SHADOWS.small, style]}>
      <View style={styles.row}>
        <View style={styles.iconWrap}>
          <Ionicons name={icon} size={20} color={COLORS.white} />
        </View>
        <View>
          <Text style={styles.label}>{label}</Text>
          <Text style={styles.status}>{status}</Text>
        </View>
      </View>
      <Text style={styles.updated}>🕐 Updated {updated}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    padding: 14,
    marginBottom: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 6,
  },
  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: 'rgba(255,255,255,0.25)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  label: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: SIZES.xs,
    fontWeight: '500',
  },
  status: {
    color: COLORS.white,
    fontSize: SIZES.lg,
    fontWeight: '700',
  },
  updated: {
    color: 'rgba(255,255,255,0.75)',
    fontSize: SIZES.xs,
  },
});