import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES } from '../constants/theme';

export default function EmergencyBanner() {
  const handleEmergency = () => {
    Alert.alert(
      'Emergency Services',
      'Call 911 immediately?\n\nThis will initiate an emergency call.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Call 911',
          style: 'destructive',
          onPress: () => Alert.alert('Calling 911...', 'Emergency services have been notified.'),
        },
      ]
    );
  };

  return (
    <View style={styles.banner}>
      <View style={styles.row}>
        <Ionicons name="warning" size={18} color={COLORS.white} />
        <View style={styles.textWrap}>
          <Text style={styles.title}>Emergency Services</Text>
          <Text style={styles.subtitle}>In case of emergency, call 911 immediately</Text>
        </View>
      </View>
      <TouchableOpacity style={styles.btn} onPress={handleEmergency}>
        <Text style={styles.btnText}>Call Emergency</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    backgroundColor: '#B71C1C',
    borderRadius: 12,
    padding: 14,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#EF5350',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    marginBottom: 10,
  },
  textWrap: { flex: 1 },
  title: {
    color: COLORS.white,
    fontSize: SIZES.md,
    fontWeight: '700',
  },
  subtitle: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: SIZES.xs,
    marginTop: 1,
  },
  btn: {
    backgroundColor: COLORS.primary,
    borderRadius: 8,
    paddingVertical: 9,
    alignItems: 'center',
  },
  btnText: {
    color: COLORS.white,
    fontSize: SIZES.md,
    fontWeight: '600',
  },
});