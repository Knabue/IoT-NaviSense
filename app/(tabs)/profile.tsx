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

const COLORS = {
  primary: '#D32F2F',
  success: '#388E3C',
  infoLight: '#1565C0',
  white: '#FFFFFF',
  text: '#212121',
  textSecondary: '#757575',
  border: '#E0E0E0',
  bg: '#F5F5F5',
  grayMid: '#9E9E9E',
};

type ProfileRowProps = {
  icon: React.ComponentProps<typeof Ionicons>['name'];
  iconBg: string;
  label: string;
  value?: string;
  onPress?: () => void;
  noBorder?: boolean;
};

function ProfileRow({ icon, iconBg, label, value, onPress, noBorder }: ProfileRowProps) {
  return (
    <TouchableOpacity
      style={[styles.row, noBorder && { borderBottomWidth: 0 }]}
      onPress={onPress}
      activeOpacity={onPress ? 0.6 : 1}
    >
      <View style={[styles.rowIcon, { backgroundColor: iconBg }]}>
        <Ionicons name={icon} size={15} color={COLORS.infoLight} />
      </View>
      <View style={styles.rowText}>
        <Text style={styles.rowLabel}>{label}</Text>
        {value && <Text style={styles.rowValue}>{value}</Text>}
      </View>
      <Ionicons name="chevron-forward" size={16} color={COLORS.grayMid} />
    </TouchableOpacity>
  );
}

export default function ProfileScreen() {
  const handleSignOut = () => {
    Alert.alert('Sign Out', 'Are you sure you want to sign out?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Sign Out', style: 'destructive' },
    ]);
  };

  const handleDeleteAccount = () => {
    Alert.alert(
      'Delete Account',
      'This will permanently delete your account and all associated data. This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive' },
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
        <Text style={styles.pageTitle}>Profile</Text>
        <Text style={styles.pageSubtitle}>Manage your account</Text>

        {/* Profile Card */}
        <View style={styles.profileCard}>
          <View style={styles.avatarWrap}>
            <View style={styles.avatar}>
              <Ionicons name="person" size={32} color={COLORS.white} />
            </View>
            <View style={styles.avatarBadge}>
              <Ionicons name="camera" size={10} color={COLORS.white} />
            </View>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.profileName}>John Smith</Text>
            <Text style={styles.profileEmail}>john.smith@example.com</Text>
          </View>
          <View style={styles.connectedBadge}>
            <Text style={styles.connectedText}>4 Devices Connected</Text>
          </View>
        </View>

        {/* Member Since */}
        <View style={styles.memberCard}>
          <View style={styles.memberRow}>
            <Ionicons name="calendar" size={15} color={COLORS.primary} />
            <Text style={styles.memberLabel}>Member Since</Text>
          </View>
          <Text style={styles.memberDate}>January 2023</Text>
        </View>

        {/* Personal Info */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Ionicons name="person-circle" size={16} color={COLORS.primary} />
            <Text style={styles.cardTitle}>Personal Info</Text>
          </View>
          <ProfileRow
            icon="person"
            iconBg="#E3F2FD"
            label="Full Name"
            value="John Smith"
          />
          <ProfileRow
            icon="mail"
            iconBg="#E8F5E9"
            label="Email Address"
            value="john.smith@example.com"
          />
          <ProfileRow
            icon="call"
            iconBg="#FFF3E0"
            label="Phone Number"
            value="+1 (555) 123-4567"
            noBorder
          />
        </View>

        {/* Address */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Ionicons name="location" size={16} color={COLORS.primary} />
            <Text style={styles.cardTitle}>Address</Text>
          </View>
          <View style={styles.addressBlock}>
            <Text style={styles.addressLine}>123 Main Street, Downtown</Text>
            <Text style={styles.addressLine2}>New York, NY 10101</Text>
          </View>
        </View>

        {/* Security */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Ionicons name="shield-checkmark" size={16} color={COLORS.primary} />
            <Text style={styles.cardTitle}>Security</Text>
          </View>
          <ProfileRow
            icon="key"
            iconBg="#FCE4EC"
            label="Change Password"
            value="Updated 5 months ago"
          />
          <ProfileRow
            icon="shield"
            iconBg="#E8EAF6"
            label="Two-Factor Auth"
            value="Add extra security"
          />
          <ProfileRow
            icon="person"
            iconBg="#E3F2FD"
            label="Edit Profile"
          />
          <ProfileRow
            icon="log-out"
            iconBg="#FFEBEE"
            label="Sign Out"
            onPress={handleSignOut}
            noBorder
          />
        </View>

        {/* Danger Zone */}
        <View style={styles.dangerCard}>
          <Text style={styles.dangerTitle}>Danger Zone</Text>
          <Text style={styles.dangerSubtitle}>
            Permanently delete your account and all associated data
          </Text>
          <TouchableOpacity style={styles.deleteBtn} onPress={handleDeleteAccount}>
            <Text style={styles.deleteBtnText}>Delete Account</Text>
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

  // Profile hero card
  profileCard: {
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginBottom: 10,
  },
  avatarWrap: { position: 'relative' },
  avatar: {
    width: 56, height: 56, borderRadius: 28,
    backgroundColor: 'rgba(255,255,255,0.3)',
    justifyContent: 'center', alignItems: 'center',
  },
  avatarBadge: {
    position: 'absolute', bottom: 0, right: 0,
    width: 18, height: 18, borderRadius: 9,
    backgroundColor: COLORS.primary,
    borderWidth: 2, borderColor: COLORS.white,
    justifyContent: 'center', alignItems: 'center',
  },
  profileName: { color: COLORS.white, fontSize: 18, fontWeight: '700' },
  profileEmail: { color: 'rgba(255,255,255,0.8)', fontSize: 12, marginTop: 2 },
  connectedBadge: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 12, paddingHorizontal: 10, paddingVertical: 4,
  },
  connectedText: { color: COLORS.white, fontSize: 11, fontWeight: '600' },

  // Member since
  memberCard: {
    backgroundColor: COLORS.white,
    borderRadius: 12, padding: 14, marginBottom: 12,
    shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 4, elevation: 2,
  },
  memberRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 4 },
  memberLabel: { color: COLORS.textSecondary, fontSize: 12 },
  memberDate: { color: COLORS.text, fontSize: 15, fontWeight: '600', marginLeft: 21 },

  // Cards
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 12, padding: 14, marginBottom: 12,
    shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 4, elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row', alignItems: 'center',
    gap: 6, marginBottom: 6,
  },
  cardTitle: { color: COLORS.text, fontSize: 14, fontWeight: '700' },

  // Row
  row: {
    flexDirection: 'row', alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1, borderBottomColor: COLORS.border,
    gap: 10,
  },
  rowIcon: {
    width: 32, height: 32, borderRadius: 8,
    justifyContent: 'center', alignItems: 'center',
  },
  rowText: { flex: 1 },
  rowLabel: { color: COLORS.text, fontSize: 14, fontWeight: '500' },
  rowValue: { color: COLORS.textSecondary, fontSize: 11, marginTop: 1 },

  // Address
  addressBlock: { paddingVertical: 10 },
  addressLine: { color: COLORS.text, fontSize: 14, fontWeight: '500' },
  addressLine2: { color: COLORS.textSecondary, fontSize: 12, marginTop: 2 },

  // Danger zone
  dangerCard: {
    backgroundColor: COLORS.white,
    borderRadius: 12, padding: 14, marginBottom: 12,
    borderWidth: 1, borderColor: '#FFCDD2',
  },
  dangerTitle: { color: COLORS.primary, fontSize: 14, fontWeight: '700', marginBottom: 4 },
  dangerSubtitle: { color: COLORS.textSecondary, fontSize: 12, marginBottom: 12 },
  deleteBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: 8, paddingVertical: 12, alignItems: 'center',
  },
  deleteBtnText: { color: COLORS.white, fontSize: 14, fontWeight: '700' },
});