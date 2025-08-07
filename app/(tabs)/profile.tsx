import { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Switch, Image } from 'react-native';
import { Settings, ChevronRight, Bell, Shield, CircleHelp as HelpCircle, LogOut } from 'lucide-react-native';
import { Colors } from '@/constants/Colors';
import { typography } from '@/styles/typography';

export default function ProfileScreen() {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.profileImageContainer}>
          <Image
            source={{ uri: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg' }}
            style={styles.profileImage}
          />
        </View>
        <Text style={styles.name}>Alex Johnson</Text>
        <Text style={styles.email}>alex.johnson@example.com</Text>
        
        <TouchableOpacity style={styles.editButton}>
          <Text style={styles.editButtonText}>Edit Profile</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>12</Text>
          <Text style={styles.statLabel}>Saved Homes</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.statItem}>
          <Text style={styles.statValue}>5</Text>
          <Text style={styles.statLabel}>Tours Completed</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.statItem}>
          <Text style={styles.statValue}>3</Text>
          <Text style={styles.statLabel}>Inquiries</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Preferences</Text>
        
        <View style={styles.settingItem}>
          <Bell size={20} color={Colors.neutral[700]} />
          <Text style={styles.settingLabel}>Notifications</Text>
          <Switch
            value={notifications}
            onValueChange={setNotifications}
            trackColor={{ false: Colors.neutral[300], true: Colors.primary[500] }}
            thumbColor={Colors.white}
            ios_backgroundColor={Colors.neutral[300]}
            style={styles.toggle}
          />
        </View>
        
        <View style={styles.settingItem}>
          <Settings size={20} color={Colors.neutral[700]} />
          <Text style={styles.settingLabel}>App Settings</Text>
          <ChevronRight size={20} color={Colors.neutral[400]} style={styles.chevron} />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Support</Text>
        
        <View style={styles.settingItem}>
          <HelpCircle size={20} color={Colors.neutral[700]} />
          <Text style={styles.settingLabel}>Help Center</Text>
          <ChevronRight size={20} color={Colors.neutral[400]} style={styles.chevron} />
        </View>
        
        <View style={styles.settingItem}>
          <Shield size={20} color={Colors.neutral[700]} />
          <Text style={styles.settingLabel}>Privacy & Terms</Text>
          <ChevronRight size={20} color={Colors.neutral[400]} style={styles.chevron} />
        </View>
      </View>

      <TouchableOpacity style={styles.logoutButton}>
        <LogOut size={20} color={Colors.error[500]} />
        <Text style={styles.logoutText}>Log Out</Text>
      </TouchableOpacity>

      <View style={styles.versionContainer}>
        <Text style={styles.versionText}>Version 1.0.0</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.neutral[50],
  },
  header: {
    backgroundColor: Colors.white,
    padding: 24,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: Colors.neutral[200],
  },
  profileImageContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    overflow: 'hidden',
    marginBottom: 16,
    shadowColor: Colors.neutral[900],
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  profileImage: {
    width: '100%',
    height: '100%',
  },
  name: {
    ...typography.h3,
    marginBottom: 4,
  },
  email: {
    ...typography.bodySmall,
    color: Colors.neutral[500],
    marginBottom: 16,
  },
  editButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: Colors.primary[700],
    borderRadius: 4,
  },
  editButtonText: {
    fontFamily: 'Inter-Medium',
    fontSize: 14,
    color: Colors.primary[700],
  },
  statsContainer: {
    flexDirection: 'row',
    backgroundColor: Colors.white,
    paddingVertical: 16,
    marginTop: 8,
    marginBottom: 8,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    ...typography.h3,
    color: Colors.primary[700],
  },
  statLabel: {
    ...typography.bodySmall,
    color: Colors.neutral[600],
  },
  divider: {
    width: 1,
    backgroundColor: Colors.neutral[200],
  },
  section: {
    backgroundColor: Colors.white,
    marginBottom: 8,
    paddingVertical: 8,
  },
  sectionTitle: {
    ...typography.subtitle,
    color: Colors.neutral[500],
    marginLeft: 16,
    marginTop: 8,
    marginBottom: 8,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 16,
  },
  settingLabel: {
    ...typography.body,
    flex: 1,
    marginLeft: 16,
  },
  toggle: {
    marginLeft: 'auto',
  },
  chevron: {
    marginLeft: 'auto',
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    marginTop: 24,
    marginHorizontal: 16,
    backgroundColor: Colors.white,
    borderRadius: 8,
  },
  logoutText: {
    ...typography.button,
    color: Colors.error[500],
    marginLeft: 8,
  },
  versionContainer: {
    alignItems: 'center',
    marginTop: 24,
    marginBottom: 32,
  },
  versionText: {
    ...typography.caption,
    color: Colors.neutral[400],
  },
});