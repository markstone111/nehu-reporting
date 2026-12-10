/**
 * Home Dashboard — app/(app)/index.tsx
 *
 * Primary landing dashboard for NEHU students and staff.
 * Canva-inspired visual hierarchy with metrics overview, quick action cards,
 * recent grievance activity, and 24/7 campus emergency contacts.
 */

import { useState } from 'react';
import { View, Text, StyleSheet, Pressable, RefreshControl, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import Ionicons from '@expo/vector-icons/Ionicons';
import { ScreenWrapper } from '@/components/layout/ScreenWrapper';
import { Card } from '@/components/common/Card';
import { Badge } from '@/components/common/Badge';
import { Avatar } from '@/components/common/Avatar';
import { IssueCard } from '@/components/issue/IssueCard';
import { EmptyState } from '@/components/issue/EmptyState';
import { useCurrentUser } from '@/hooks/useAuth';
import { useMyIssues } from '@/hooks/useIssues';
import { capitalize } from '@/utils/text.utils';
import { COLORS, TYPOGRAPHY, SPACING, RADIUS } from '@/constants/theme';
import type { IssueSummary } from '@/types/api.types';

export default function HomeScreen() {
  const router = useRouter();
  const { user } = useCurrentUser();
  const { data: issuesData, refetch, isRefetching } = useMyIssues({ page: 1, pageSize: 5 });

  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = async () => {
    setRefreshing(true);
    await refetch();
    setRefreshing(false);
  };

  const displayName = user?.name ?? 'Campus Member';
  const displayRole = user?.role ? capitalize(user.role) : 'Student';

  // Calculate live statistics
  const issues = issuesData?.data ?? [];
  const totalCount = issuesData?.total ?? issues.length;
  const inProgressCount = issues.filter(
    (i) => i.status === 'IN_PROGRESS' || i.status === 'UNDER_REVIEW' || i.status === 'ASSIGNED',
  ).length;
  const resolvedCount = issues.filter((i) => i.status === 'RESOLVED').length;

  const recentIssues = issues.slice(0, 3);

  const handleIssuePress = (issue: IssueSummary) => {
    router.push(`/(app)/issues/${issue.id}`);
  };

  return (
    <ScreenWrapper scrollable={false} backgroundColor={COLORS.gray50}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing || isRefetching}
            onRefresh={handleRefresh}
            colors={[COLORS.primary]}
            tintColor={COLORS.primary}
          />
        }
      >
        {/* Hero Welcome & Live Metrics Card */}
        <View style={styles.heroCard}>
          <View style={styles.heroAccentCircle} />
          <View style={styles.heroTopRow}>
            <View style={styles.headerTextContainer}>
              <View style={styles.roleBadgeRow}>
                <Text style={styles.universitySubtext} numberOfLines={1}>
                  KASUNWAI • NEHU SHILLONG
                </Text>
                <View style={styles.heroRolePill}>
                  <Text style={styles.heroRoleText}>{displayRole}</Text>
                </View>
              </View>
              <Text style={styles.welcomeGreeting} numberOfLines={1}>
                Hello, {displayName}
              </Text>
            </View>

            <Pressable
              onPress={() => router.push('/profile')}
              hitSlop={8}
              accessibilityRole="button"
              accessibilityLabel="Open profile"
            >
              <Avatar name={displayName} imageUrl={user?.avatarUrl} size="md" />
            </Pressable>
          </View>

          {/* Embedded Translucent Metrics Bar */}
          <View style={styles.metricsStrip}>
            <View style={styles.metricCell}>
              <Text style={styles.metricNumber}>{totalCount}</Text>
              <Text style={styles.metricLabel}>Total Filed</Text>
            </View>
            <View style={styles.metricDivider} />
            <View style={styles.metricCell}>
              <Text style={styles.metricNumber}>{inProgressCount}</Text>
              <Text style={styles.metricLabel}>Active</Text>
            </View>
            <View style={styles.metricDivider} />
            <View style={styles.metricCell}>
              <Text style={styles.metricNumber}>{resolvedCount}</Text>
              <Text style={styles.metricLabel}>Resolved</Text>
            </View>
          </View>
        </View>

        {/* Quick Report Action Cards */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionTitle}>File Grievance or Report</Text>
        </View>

        <View style={styles.actionCardsRow}>
          {/* Option 1: Standard Structured Form */}
          <Card
            variant="elevated"
            padding="md"
            onPress={() => router.push('/(app)/report/form')}
            style={styles.actionCard}
          >
            <View>
              <View style={[styles.actionIconBadge, { backgroundColor: COLORS.primarySubtle }]}>
                <Ionicons name="document-text" size={22} color={COLORS.primary} />
              </View>
              <Text style={styles.actionCardTitle}>Standard Form</Text>
              <Text style={styles.actionCardDesc}>
                Structured grievance with campus category & location
              </Text>
            </View>
            <View style={[styles.actionCardFooter, styles.actionFooterPrimary]}>
              <Text style={styles.actionCardLink}>Open Form</Text>
              <Ionicons name="arrow-forward" size={14} color={COLORS.primary} />
            </View>
          </Card>

          {/* Option 2: AI Chatbot Assistant */}
          <Card
            variant="elevated"
            padding="md"
            onPress={() => router.push('/(app)/report/chatbot')}
            style={[styles.actionCard, styles.actionCardAI]}
          >
            <View>
              <View style={styles.aiBadgeRow}>
                <View style={[styles.actionIconBadge, styles.aiIconBadge, { backgroundColor: COLORS.accentLight }]}>
                  <Ionicons name="chatbubbles" size={22} color={COLORS.accent} />
                </View>
                <Badge label="AI" variant="secondary" size="sm" />
              </View>
              <Text style={styles.actionCardTitle}>Chat with AI</Text>
              <Text style={styles.actionCardDesc}>
                Natural language drafting & smart categorization
              </Text>
            </View>
            <View style={[styles.actionCardFooter, styles.actionFooterAI]}>
              <Text style={[styles.actionCardLink, { color: '#B45309' }]}>Start Chat</Text>
              <Ionicons name="arrow-forward" size={14} color="#B45309" />
            </View>
          </Card>
        </View>

        {/* Recent Grievances Section */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionTitle}>Recent Grievances</Text>
          <Pressable
            onPress={() => router.push('/issues')}
            hitSlop={8}
            accessibilityRole="button"
          >
            <Text style={styles.viewAllLink}>View All ({totalCount})</Text>
          </Pressable>
        </View>

        {recentIssues.length > 0 ? (
          recentIssues.map((issue) => (
            <IssueCard key={issue.id} issue={issue} onPress={handleIssuePress} />
          ))
        ) : (
          <EmptyState
            icon="document-text-outline"
            title="No Grievances Reported Yet"
            message="Issues you submit via form or chatbot will appear here with live tracking."
            actionTitle="Report an Issue"
            onAction={() => router.push('/(app)/report/form')}
          />
        )}

        {/* Compact Anti-Ragging & Emergency Helpline Strip */}
        <View style={styles.emergencyStrip}>
          <Ionicons name="shield-checkmark-outline" size={18} color={COLORS.error} />
          <View style={styles.emergencyTextContainer}>
            <Text style={styles.emergencyTitle}>Anti-Ragging & Safety Cell</Text>
            <Text style={styles.emergencySubtitle}>
              Helpline 1800-180-5522 • proctor@nehu.ac.in
            </Text>
          </View>
        </View>
      </ScrollView>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    paddingHorizontal: SPACING.base,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.xxxl,
  },
  heroCard: {
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.xl,
    padding: SPACING.base,
    marginBottom: SPACING.xl,
    overflow: 'hidden',
    position: 'relative',
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 4,
  },
  heroAccentCircle: {
    position: 'absolute',
    top: -40,
    right: -30,
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
  },
  heroTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.base,
  },
  headerTextContainer: {
    flex: 1,
    marginRight: SPACING.md,
  },
  roleBadgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
    marginBottom: 4,
  },
  universitySubtext: {
    flexShrink: 1,
    fontFamily: TYPOGRAPHY.fontFamily.bold,
    fontSize: 10,
    letterSpacing: TYPOGRAPHY.letterSpacing.caps,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  heroRolePill: {
    backgroundColor: 'rgba(255, 255, 255, 0.18)',
    paddingHorizontal: SPACING.xs + 2,
    paddingVertical: 2,
    borderRadius: RADIUS.full,
  },
  heroRoleText: {
    fontFamily: TYPOGRAPHY.fontFamily.semiBold,
    fontSize: 10,
    color: COLORS.white,
  },
  welcomeGreeting: {
    fontFamily: TYPOGRAPHY.fontFamily.bold,
    fontSize: TYPOGRAPHY.fontSize.xl,
    color: COLORS.white,
  },
  metricsStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.14)',
    borderRadius: RADIUS.lg,
    paddingVertical: SPACING.sm + 2,
  },
  metricCell: {
    flex: 1,
    alignItems: 'center',
  },
  metricDivider: {
    width: 1,
    height: 26,
    backgroundColor: 'rgba(255, 255, 255, 0.22)',
  },
  metricNumber: {
    fontFamily: TYPOGRAPHY.fontFamily.bold,
    fontSize: TYPOGRAPHY.fontSize.lg,
    color: COLORS.white,
  },
  metricLabel: {
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    fontSize: 11,
    color: 'rgba(255, 255, 255, 0.82)',
    marginTop: 1,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  sectionTitle: {
    fontFamily: TYPOGRAPHY.fontFamily.bold,
    fontSize: TYPOGRAPHY.fontSize.md,
    color: COLORS.gray900,
  },
  viewAllLink: {
    fontFamily: TYPOGRAPHY.fontFamily.semiBold,
    fontSize: TYPOGRAPHY.fontSize.sm,
    color: COLORS.primary,
  },
  actionCardsRow: {
    flexDirection: 'row',
    gap: SPACING.md,
    marginBottom: SPACING.xl,
  },
  actionCard: {
    flex: 1,
    justifyContent: 'space-between',
    backgroundColor: COLORS.white,
  },
  actionCardAI: {
    borderColor: '#FDE68A',
  },
  aiBadgeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  aiIconBadge: {
    marginBottom: 0,
  },
  actionIconBadge: {
    width: 40,
    height: 40,
    borderRadius: RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.sm,
  },
  actionCardTitle: {
    fontFamily: TYPOGRAPHY.fontFamily.bold,
    fontSize: TYPOGRAPHY.fontSize.base,
    color: COLORS.gray900,
    marginBottom: SPACING.xxs,
  },
  actionCardDesc: {
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    fontSize: TYPOGRAPHY.fontSize.xs,
    color: COLORS.gray500,
    lineHeight: TYPOGRAPHY.fontSize.xs * 1.4,
    marginBottom: SPACING.md,
  },
  actionCardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 6,
    paddingHorizontal: SPACING.sm + 2,
    borderRadius: RADIUS.full,
  },
  actionFooterPrimary: {
    backgroundColor: COLORS.primarySubtle,
  },
  actionFooterAI: {
    backgroundColor: COLORS.accentLight,
  },
  actionCardLink: {
    fontFamily: TYPOGRAPHY.fontFamily.semiBold,
    fontSize: TYPOGRAPHY.fontSize.xs,
    color: COLORS.primary,
  },
  emergencyStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    backgroundColor: '#FFF7ED',
    borderWidth: 1,
    borderColor: '#FED7AA',
    borderRadius: RADIUS.lg,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm + 2,
    marginTop: SPACING.base,
  },
  emergencyTextContainer: {
    flex: 1,
  },
  emergencyTitle: {
    fontFamily: TYPOGRAPHY.fontFamily.bold,
    fontSize: TYPOGRAPHY.fontSize.xs + 1,
    color: COLORS.gray900,
  },
  emergencySubtitle: {
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    fontSize: 11,
    color: COLORS.gray600,
    marginTop: 1,
  },
});
