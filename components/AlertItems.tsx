import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES } from '../constants/theme';

const severityColors: Record<'Medium' | 'Low' | 'High', string> = {
  Medium: COLORS.alertMedium,
  Low: COLORS.alertLow,
  High: COLORS.primary,
};

type AlertSeverity = 'Medium' | 'Low' | 'High';

type Alert = {
  id: string;
  type: 'smoke' | 'fire';
  title: string;
  severity: AlertSeverity;
  time: string;
  location: string;
  resolved: boolean;
};

type AlertItemProps = {
  alert: Alert;
  onResolve: (id: string) => void;
};

export default function AlertItem({ alert, onResolve }: AlertItemProps) {
  const isSmoke = alert.type === 'smoke';

  return (
    <View style={styles.item}>
      <View style={styles.topRow}>
        <View style={styles.leftRow}>
          <View style={[styles.iconWrap, { backgroundColor: isSmoke ? '#FFF3E0' : '#FFEBEE' }]}>
            <Ionicons
              name={isSmoke ? 'cloud' : 'flame'}
              size={16}
              color={isSmoke ? COLORS.alertMedium : COLORS.primary}
            />
          </View>
          <View>
            <Text style={styles.title}>{alert.title}</Text>
            <Text style={styles.time}>{alert.time}</Text>
            <Text style={styles.location}>{alert.location}</Text>
          </View>
        </View>
        <View style={[styles.badge, { backgroundColor: severityColors[alert.severity] + '22' }]}>
          <Text style={[styles.badgeText, { color: severityColors[alert.severity] }]}>
            {alert.severity}
          </Text>
        </View>
      </View>

      {!alert.resolved ? (
        <TouchableOpacity style={styles.resolveBtn} onPress={() => onResolve(alert.id)}>
          <Ionicons name="close-circle-outline" size={14} color={COLORS.primary} />
          <Text style={styles.resolveText}>Mark as Resolved</Text>
        </TouchableOpacity>
      ) : (
        <View style={styles.resolvedBtn}>
          <Ionicons name="checkmark-circle" size={14} color={COLORS.success} />
          <Text style={styles.resolvedText}>Resolved</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  item: {
    backgroundColor: COLORS.white,
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  leftRow: {
    flexDirection: 'row',
    gap: 10,
    flex: 1,
  },
  iconWrap: {
    width: 32,
    height: 32,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    color: COLORS.text,
    fontSize: SIZES.md,
    fontWeight: '600',
  },
  time: {
    color: COLORS.textSecondary,
    fontSize: SIZES.xs,
    marginTop: 1,
  },
  location: {
    color: COLORS.textSecondary,
    fontSize: SIZES.xs,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
  },
  badgeText: {
    fontSize: SIZES.xs,
    fontWeight: '600',
  },
  resolveBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    paddingVertical: 7,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.primary,
  },
  resolveText: {
    color: COLORS.primary,
    fontSize: SIZES.sm,
    fontWeight: '500',
  },
  resolvedBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    paddingVertical: 7,
    borderRadius: 8,
    backgroundColor: '#E8F5E9',
  },
  resolvedText: {
    color: COLORS.success,
    fontSize: SIZES.sm,
    fontWeight: '500',
  },
});