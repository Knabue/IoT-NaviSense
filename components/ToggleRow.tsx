import React from 'react';
import { View, Text, Switch, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES } from '../constants/theme';

type ToggleRowProps = {
  icon: React.ComponentProps<typeof Ionicons>['name'];
  iconBg?: string;
  label: string;
  description?: string;
  value: boolean;
  onToggle: (value: boolean) => void;
};

export default function ToggleRow({ icon, iconBg, label, description, value, onToggle }: ToggleRowProps) {
  return (
    <View style={styles.row}>
      <View style={[styles.iconWrap, { backgroundColor: iconBg || '#E3F2FD' }]}>
        <Ionicons name={icon} size={16} color={COLORS.infoLight} />
      </View>
      <View style={styles.textWrap}>
        <Text style={styles.label}>{label}</Text>
        {description && <Text style={styles.description}>{description}</Text>}
      </View>
      <Switch
        value={value}
        onValueChange={onToggle}
        trackColor={{ false: COLORS.grayLight, true: COLORS.primary }}
        thumbColor={COLORS.white}
      />
    </View>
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
  description: {
    color: COLORS.textSecondary,
    fontSize: SIZES.xs,
    marginTop: 1,
  },
});