import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES } from '../constants/theme';

type SectionCardProps = {
  icon: React.ComponentProps<typeof Ionicons>['name'];
  title: string;
  children: React.ReactNode;
  style?: ViewStyle;
};

export default function SectionCard({ icon, title, children, style }: SectionCardProps) {
  return (
    <View style={[styles.card, SHADOWS.small, style]}>
      <View style={styles.header}>
        <Ionicons name={icon} size={16} color={COLORS.primary} />
        <Text style={styles.title}>{title}</Text>
      </View>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 14,
    marginBottom: 14,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 4,
  },
  title: {
    color: COLORS.text,
    fontSize: SIZES.md,
    fontWeight: '700',
  },
});