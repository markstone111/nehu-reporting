/**
 * App Tabs Layout — app/(app)/(tabs)/_layout.tsx
 *
 * Bottom tab navigator with 5 visible tabs:
 *   Home (index)    — Dashboard / metrics / recent activity
 *   My Issues       — User's submitted issues list & search
 *   Report          — Central action to file grievance (form or chatbot)
 *   Notifications   — Alerts & status updates
 *   Profile         — User profile & dev settings
 */

import { Tabs } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useUnreadNotificationCount } from '@/hooks/useNotifications';
import { COLORS, TYPOGRAPHY, SPACING } from '@/constants/theme';

export default function AppTabsLayout() {
  const insets = useSafeAreaInsets();
  const { data: unreadData } = useUnreadNotificationCount();
  const unreadCount = unreadData?.unreadCount ?? 0;
  const bottomPad = Math.max(insets.bottom, SPACING.sm);

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.gray400,
        tabBarStyle: [
          styles.tabBar,
          {
            height: 54 + bottomPad,
            paddingBottom: bottomPad,
          },
        ],
        tabBarLabelStyle: styles.tabBarLabel,
        tabBarHideOnKeyboard: true,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ focused, color }) => (
            <Ionicons
              name={focused ? 'home' : 'home-outline'}
              size={22}
              color={typeof color === 'string' ? color : undefined}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="issues/index"
        options={{
          title: 'My Issues',
          tabBarIcon: ({ focused, color }) => (
            <Ionicons
              name={focused ? 'file-tray-full' : 'file-tray-full-outline'}
              size={22}
              color={typeof color === 'string' ? color : undefined}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="report/index"
        options={{
          title: 'Report',
          tabBarIcon: ({ focused }) => (
            <View style={[styles.reportIconCircle, focused && styles.reportIconCircleActive]}>
              <Ionicons name="add" size={26} color={COLORS.white} />
            </View>
          ),
          tabBarLabel: () => null, // Hidden label for prominent center action button
        }}
      />
      <Tabs.Screen
        name="notifications"
        options={{
          title: 'Alerts',
          ...(unreadCount > 0
            ? {
                tabBarBadge: unreadCount,
                tabBarBadgeStyle: {
                  backgroundColor: COLORS.error,
                  color: COLORS.white,
                  fontSize: 10,
                  fontFamily: TYPOGRAPHY.fontFamily.bold,
                },
              }
            : {}),
          tabBarIcon: ({ focused, color }) => (
            <Ionicons
              name={focused ? 'notifications' : 'notifications-outline'}
              size={22}
              color={typeof color === 'string' ? color : undefined}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ focused, color }) => (
            <Ionicons
              name={focused ? 'person' : 'person-outline'}
              size={22}
              color={typeof color === 'string' ? color : undefined}
            />
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: COLORS.white,
    borderTopColor: COLORS.gray200,
    borderTopWidth: 1,
    paddingTop: SPACING.xs,
    paddingBottom: SPACING.sm,
    height: 62,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
  },
  tabBarLabel: {
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    fontSize: 11,
    marginTop: 2,
  },
  reportIconCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
    elevation: 3,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  reportIconCircleActive: {
    backgroundColor: COLORS.primaryLight,
  },
});
