import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAlerts } from '../../src/context/AlertContext';

const COLORS = {
  primary: '#D32F2F',
  success: '#388E3C',
  infoLight: '#1565C0',
  alertMedium: '#F57C00',
  alertLow: '#388E3C',
  white: '#FFFFFF',
  text: '#212121',
  textSecondary: '#757575',
  border: '#E0E0E0',
  bg: '#F5F5F5',
};

const SEVERITY_COLORS: Record<string, string> = {
  High: COLORS.primary,
  Medium: COLORS.alertMedium,
  Low: COLORS.alertLow,
};

export default function HomeScreen() {
  const { alerts, smokeStatus, fireStatus, deviceLocation, resolveAlert } = useAlerts();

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
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerIcon}>
          <Ionicons name="flame" size={22} color={COLORS.white} />
        </View>
        <View>
          <Text style={styles.headerTitle}>NaviSense</Text>
          <Text style={styles.headerSubtitle}>Smart Assistance & Safety</Text>
        </View>
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        {/* Status Cards */}
        <View style={[styles.statusCard, { backgroundColor: COLORS.success }]}>
          <View style={styles.statusRow}>
            <View style={styles.statusIconWrap}>
              <Ionicons name="cloud" size={20} color={COLORS.white} />
            </View>
            <View>
              <Text style={styles.statusLabel}>Smoke Detection</Text>
              <Text style={styles.statusValue}>{smokeStatus.status}</Text>
            </View>
          </View>
          <Text style={styles.statusUpdated}>🕐 Updated {smokeStatus.updated}</Text>
        </View>

        <View style={[styles.statusCard, { backgroundColor: COLORS.infoLight }]}>
          <View style={styles.statusRow}>
            <View style={styles.statusIconWrap}>
              <Ionicons name="flame" size={20} color={COLORS.white} />
            </View>
            <View>
              <Text style={styles.statusLabel}>Fire Detection</Text>
              <Text style={styles.statusValue}>{fireStatus.status}</Text>
            </View>
          </View>
          <Text style={styles.statusUpdated}>🕐 Updated {fireStatus.updated}</Text>
        </View>

        {/* Device Location */}
        <View style={styles.locationCard}>
          <View style={styles.locationRow}>
            <Ionicons name="location" size={18} color={COLORS.primary} />
            <View>
              <Text style={styles.locationLabel}>Device Location</Text>
              <Text style={styles.locationBuilding}>{deviceLocation.building}</Text>
              <Text style={styles.locationAddress}>{deviceLocation.address}</Text>
            </View>
          </View>
        </View>

        {/* Recent Alerts */}
        <Text style={styles.sectionTitle}>Recent Alerts</Text>

        {alerts.map((alert) => {
          const isSmoke = alert.type === 'smoke';
          const severityColor = SEVERITY_COLORS[alert.severity] ?? COLORS.alertMedium;

          return (
            <View key={alert.id} style={styles.alertCard}>
              <View style={styles.alertTopRow}>
                <View style={styles.alertLeft}>
                  <View style={[styles.alertIcon, { backgroundColor: isSmoke ? '#FFF3E0' : '#FFEBEE' }]}>
                    <Ionicons
                      name={isSmoke ? 'cloud' : 'flame'}
                      size={16}
                      color={isSmoke ? COLORS.alertMedium : COLORS.primary}
                    />
                  </View>
                  <View>
                    <Text style={styles.alertTitle}>{alert.title}</Text>
                    <Text style={styles.alertMeta}>{alert.time}</Text>
                    <Text style={styles.alertMeta}>{alert.location}</Text>
                  </View>
                </View>
                <View style={[styles.badge, { backgroundColor: severityColor + '22' }]}>
                  <Text style={[styles.badgeText, { color: severityColor }]}>{alert.severity}</Text>
                </View>
              </View>

              {!alert.resolved ? (
                <TouchableOpacity style={styles.resolveBtn} onPress={() => resolveAlert(alert.id)}>
                  <Ionicons name="close-circle-outline" size={14} color={COLORS.primary} />
                  <Text style={styles.resolveBtnText}>Mark as Resolved</Text>
                </TouchableOpacity>
              ) : (
                <View style={styles.resolvedBtn}>
                  <Ionicons name="checkmark-circle" size={14} color={COLORS.success} />
                  <Text style={styles.resolvedBtnText}>Resolved</Text>
                </View>
              )}
            </View>
          );
        })}

        {/* Emergency Banner */}
        <View style={styles.emergencyBanner}>
          <View style={styles.emergencyRow}>
            <Ionicons name="warning" size={18} color={COLORS.white} />
            <View style={{ flex: 1 }}>
              <Text style={styles.emergencyTitle}>Emergency Services</Text>
              <Text style={styles.emergencySubtitle}>In case of emergency, call 911 immediately</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.emergencyBtn} onPress={handleEmergency}>
            <Text style={styles.emergencyBtnText}>Call Emergency</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  header: {
    backgroundColor: COLORS.primary,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 52,
    paddingBottom: 14,
    gap: 10,
  },
  headerIcon: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: 'rgba(255,255,255,0.25)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: { color: COLORS.white, fontSize: 16, fontWeight: '700' },
  headerSubtitle: { color: 'rgba(255,255,255,0.8)', fontSize: 12 },
  scroll: { flex: 1 },
  content: { padding: 16, paddingBottom: 32 },

  // Status cards
  statusCard: {
    borderRadius: 12,
    padding: 14,
    marginBottom: 8,
  },
  statusRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 6 },
  statusIconWrap: {
    width: 36, height: 36, borderRadius: 8,
    backgroundColor: 'rgba(255,255,255,0.25)',
    justifyContent: 'center', alignItems: 'center',
  },
  statusLabel: { color: 'rgba(255,255,255,0.85)', fontSize: 12, fontWeight: '500' },
  statusValue: { color: COLORS.white, fontSize: 20, fontWeight: '700' },
  statusUpdated: { color: 'rgba(255,255,255,0.75)', fontSize: 11 },

  // Location
  locationCard: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 14,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  locationRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
  locationLabel: { color: COLORS.textSecondary, fontSize: 11, marginBottom: 2 },
  locationBuilding: { color: COLORS.text, fontSize: 15, fontWeight: '600' },
  locationAddress: { color: COLORS.textSecondary, fontSize: 11, marginTop: 2 },

  // Section title
  sectionTitle: { color: COLORS.text, fontSize: 15, fontWeight: '700', marginBottom: 10 },

  // Alert cards
  alertCard: {
    backgroundColor: COLORS.white,
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  alertTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  alertLeft: { flexDirection: 'row', gap: 10, flex: 1 },
  alertIcon: {
    width: 32, height: 32, borderRadius: 8,
    justifyContent: 'center', alignItems: 'center',
  },
  alertTitle: { color: COLORS.text, fontSize: 14, fontWeight: '600' },
  alertMeta: { color: COLORS.textSecondary, fontSize: 11, marginTop: 1 },
  badge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 12 },
  badgeText: { fontSize: 11, fontWeight: '600' },
  resolveBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: 4, paddingVertical: 7, borderRadius: 8,
    borderWidth: 1, borderColor: COLORS.primary,
  },
  resolveBtnText: { color: COLORS.primary, fontSize: 13, fontWeight: '500' },
  resolvedBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: 4, paddingVertical: 7, borderRadius: 8,
    backgroundColor: '#E8F5E9',
  },
  resolvedBtnText: { color: COLORS.success, fontSize: 13, fontWeight: '500' },

  // Emergency
  emergencyBanner: {
    backgroundColor: '#B71C1C',
    borderRadius: 12,
    padding: 14,
    marginTop: 6,
    borderWidth: 1,
    borderColor: '#EF5350',
  },
  emergencyRow: {
    flexDirection: 'row', alignItems: 'flex-start',
    gap: 8, marginBottom: 10,
  },
  emergencyTitle: { color: COLORS.white, fontSize: 14, fontWeight: '700' },
  emergencySubtitle: { color: 'rgba(255,255,255,0.8)', fontSize: 12, marginTop: 1 },
  emergencyBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: 8, paddingVertical: 9, alignItems: 'center',
  },
  emergencyBtnText: { color: COLORS.white, fontSize: 14, fontWeight: '600' },
});