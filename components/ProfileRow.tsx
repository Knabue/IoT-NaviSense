import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES } from '../constants/theme';

type ProfileRowProps = {
  icon: React.ComponentProps<typeof Ionicons>['name'];
  iconBg?: string;
  label: string;
  value?: string;
  onPress?: () => void;
  chevron?: boolean;
};

export default function ProfileRow({ icon, iconBg, label, value, onPress, chevron = true }: ProfileRowProps) {
  return (
    <TouchableOpacity style={styles.row} onPress={onPress} activeOpacity={onPress ? 0.6 : 1}>
      <View style={[styles.iconWrap, { backgroundColor: iconBg || '#F5F5F5' }]}>
        <Ionicons name={icon} size={15} color={COLORS.infoLight} />
      </View>
      <View style={styles.textWrap}>
        <Text style={styles.label}>{label}</Text>
        {value && <Text style={styles.value}>{value}</Text>}
      </View>
      {chevron && <Ionicons name="chevron-forward" size={16} color={COLORS.grayMid} />}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    gap: 10,
  },
  iconWrap: {
    width: 32,
    height: 32,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textWrap: { flex: 1 },
  label: {
    color: COLORS.text,
    fontSize: SIZES.md,
    fontWeight: '500',
  },
  value: {
    color: COLORS.textSecondary,
    fontSize: SIZES.xs,
    marginTop: 1,
  },
});