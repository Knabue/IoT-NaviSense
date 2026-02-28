import React from 'react';
import {
  View,
  Text,
  ScrollView,
  Switch,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import Slider from '@react-native-community/slider';
import { Ionicons } from '@expo/vector-icons';
import { useSettings } from '../../src/context/SettingsContext';

const COLORS = {
  primary: '#D32F2F',
  success: '#388E3C',
  infoLight: '#1565C0',
  alertMedium: '#F57C00',
  white: '#FFFFFF',
  text: '#212121',
  textSecondary: '#757575',
  border: '#E0E0E0',
  bg: '#F5F5F5',
  grayLight: '#BDBDBD',
  grayMid: '#9E9E9E',
};

export default function SettingsScreen() {
  const { settings, updateSetting, resetSettings } = useSettings();

  const handleSave = () => {
    Alert.alert('Settings Saved', 'Your settings have been saved successfully.');
  };

  const handleReset = () => {
    Alert.alert('Reset Settings', 'Reset all settings to default?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Reset', style: 'destructive', onPress: resetSettings },
    ]);
  };

  const sensitivityLabel =
    settings.sensitivityLevel < 0.4 ? 'Low' :
    settings.sensitivityLevel < 0.7 ? 'Medium' : 'High';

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
        <Text style={styles.pageTitle}>Settings</Text>
        <Text style={styles.pageSubtitle}>Configure your app</Text>

        {/* Notifications */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Ionicons name="notifications" size={16} color={COLORS.primary} />
            <Text style={styles.cardTitle}>Notifications</Text>
          </View>

          <ToggleRow
            icon="phone-portrait"
            iconBg="#E3F2FD"
            label="Push Notifications"
            description="Instant alerts on device"
            value={settings.pushNotifications}
            onToggle={(v) => updateSetting('pushNotifications', v)}
          />
          <ToggleRow
            icon="mail"
            iconBg="#E8F5E9"
            label="Email Alerts"
            description="Receive via email"
            value={settings.emailAlerts}
            onToggle={(v) => updateSetting('emailAlerts', v)}
          />
          <ToggleRow
            icon="chatbubble"
            iconBg="#F3E5F5"
            label="SMS Messages"
            description="Text for critical alerts"
            value={settings.smsMessages}
            onToggle={(v) => updateSetting('smsMessages', v)}
            noBorder
          />
        </View>

        {/* Alert Behavior */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Ionicons name="notifications-circle" size={16} color={COLORS.primary} />
            <Text style={styles.cardTitle}>Alert Behavior</Text>
          </View>

          <ToggleRow
            icon="volume-high"
            iconBg="#FFF3E0"
            label="Sound"
            description="Play alert sound"
            value={settings.sound}
            onToggle={(v) => updateSetting('sound', v)}
          />
          <ToggleRow
            icon="phone-portrait"
            iconBg="#FFF8E1"
            label="Vibration"
            description="Vibrate on alert"
            value={settings.vibration}
            onToggle={(v) => updateSetting('vibration', v)}
          />

          {/* Alert Tone row */}
          <TouchableOpacity style={styles.arrowRow}>
            <View style={[styles.rowIconWrap, { backgroundColor: '#E8F5E9' }]}>
              <Ionicons name="musical-note" size={16} color={COLORS.infoLight} />
            </View>
            <View style={styles.rowTextWrap}>
              <Text style={styles.rowLabel}>Alert Tone</Text>
              <Text style={styles.rowValue}>{settings.alertTone}</Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color={COLORS.grayMid} />
          </TouchableOpacity>
        </View>

        {/* Detection Sensitivity */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Ionicons name="radio" size={16} color={COLORS.primary} />
            <Text style={styles.cardTitle}>Detection Sensitivity</Text>
          </View>

          <View style={styles.sensitivityHeader}>
            <Text style={styles.rowLabel}>Sensitivity Level</Text>
            <Text style={styles.sensitivityPct}>
              {Math.round(settings.sensitivityLevel * 100)}%
            </Text>
          </View>

          <Slider
            style={{ width: '100%', height: 36 }}
            minimumValue={0}
            maximumValue={1}
            value={settings.sensitivityLevel}
            onValueChange={(v) => updateSetting('sensitivityLevel', v)}
            minimumTrackTintColor={COLORS.primary}
            maximumTrackTintColor={COLORS.grayLight}
            thumbTintColor={COLORS.primary}
          />

          <View style={styles.sliderLabels}>
            <Text style={styles.sliderLabel}>Low</Text>
            <Text style={styles.sliderLabel}>Medium</Text>
            <Text style={styles.sliderLabel}>High</Text>
          </View>

          {settings.sensitivityLevel >= 0.7 && (
            <View style={styles.sensitivityHint}>
              <Text style={styles.sensitivityHintText}>
                Higher sensitivity ensures early detection but may increase false alarms.
              </Text>
            </View>
          )}
        </View>

        {/* Emergency Contacts */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Ionicons name="call" size={16} color={COLORS.primary} />
            <Text style={styles.cardTitle}>Emergency Contacts</Text>
          </View>

          <ContactRow label="Primary Contact" value={settings.primaryContact} />
          <ContactRow label="Secondary Contact" value={settings.secondaryContact} />
          <ContactRow label="Emergency Email" value={settings.emergencyEmail} noBorder />
        </View>

        {/* Save Button */}
        <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
          <Text style={styles.saveBtnText}>Save Settings</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.resetBtn} onPress={handleReset}>
          <Text style={styles.resetBtnText}>Reset to Default</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

type ToggleRowProps = {
  icon: React.ComponentProps<typeof Ionicons>['name'];
  iconBg: string;
  label: string;
  description?: string;
  value: boolean;
  onToggle: (v: boolean) => void;
  noBorder?: boolean;
};

function ToggleRow({ icon, iconBg, label, description, value, onToggle, noBorder }: ToggleRowProps) {
  return (
    <View style={[styles.toggleRow, noBorder && { borderBottomWidth: 0 }]}>
      <View style={[styles.rowIconWrap, { backgroundColor: iconBg }]}>
        <Ionicons name={icon} size={16} color="#1565C0" />
      </View>
      <View style={styles.rowTextWrap}>
        <Text style={styles.rowLabel}>{label}</Text>
        {description && <Text style={styles.rowDescription}>{description}</Text>}
      </View>
      <Switch
        value={value}
        onValueChange={onToggle}
        trackColor={{ false: '#BDBDBD', true: '#D32F2F' }}
        thumbColor="#FFFFFF"
      />
    </View>
  );
}

type ContactRowProps = {
  label: string;
  value: string;
  noBorder?: boolean;
};

function ContactRow({ label, value, noBorder }: ContactRowProps) {
  return (
    <TouchableOpacity style={[styles.arrowRow, noBorder && { borderBottomWidth: 0 }]}>
      <View style={styles.rowTextWrap}>
        <Text style={styles.rowLabel}>{label}</Text>
        <Text style={styles.rowDescription}>{value}</Text>
      </View>
      <Ionicons name="chevron-forward" size={16} color="#9E9E9E" />
    </TouchableOpacity>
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
    width: 36, height: 36, borderRadius: 8,
    backgroundColor: 'rgba(255,255,255,0.25)',
    justifyContent: 'center', alignItems: 'center',
  },
  headerTitle: { color: COLORS.white, fontSize: 16, fontWeight: '700' },
  headerSubtitle: { color: 'rgba(255,255,255,0.8)', fontSize: 12 },
  scroll: { flex: 1 },
  content: { padding: 16, paddingBottom: 40 },
  pageTitle: { color: COLORS.text, fontSize: 22, fontWeight: '700', marginBottom: 2 },
  pageSubtitle: { color: COLORS.textSecondary, fontSize: 13, marginBottom: 16 },

  card: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 14,
    marginBottom: 14,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row', alignItems: 'center',
    gap: 6, marginBottom: 10,
  },
  cardTitle: { color: COLORS.text, fontSize: 14, fontWeight: '700' },

  toggleRow: {
    flexDirection: 'row', alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1, borderBottomColor: COLORS.border,
    gap: 10,
  },
  arrowRow: {
    flexDirection: 'row', alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1, borderBottomColor: COLORS.border,
    gap: 10,
  },
  rowIconWrap: {
    width: 32, height: 32, borderRadius: 8,
    justifyContent: 'center', alignItems: 'center',
  },
  rowTextWrap: { flex: 1 },
  rowLabel: { color: COLORS.text, fontSize: 14, fontWeight: '500' },
  rowDescription: { color: COLORS.textSecondary, fontSize: 11, marginTop: 1 },
  rowValue: { color: COLORS.textSecondary, fontSize: 12, marginTop: 1 },

  sensitivityHeader: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
  },
  sensitivityPct: { color: COLORS.primary, fontSize: 14, fontWeight: '700' },
  sliderLabels: {
    flexDirection: 'row', justifyContent: 'space-between', marginTop: -4,
  },
  sliderLabel: { color: COLORS.textSecondary, fontSize: 11 },
  sensitivityHint: {
    backgroundColor: '#E3F2FD', borderRadius: 8,
    padding: 10, marginTop: 10,
  },
  sensitivityHintText: { color: '#1565C0', fontSize: 12 },

  saveBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: 10, paddingVertical: 14,
    alignItems: 'center', marginBottom: 10,
  },
  saveBtnText: { color: COLORS.white, fontSize: 15, fontWeight: '700' },
  resetBtn: {
    borderRadius: 10, paddingVertical: 14,
    alignItems: 'center',
  },
  resetBtnText: { color: COLORS.textSecondary, fontSize: 14 },
});