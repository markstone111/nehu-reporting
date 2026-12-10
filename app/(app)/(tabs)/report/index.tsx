/**
 * Report Hub Screen — app/(app)/report/index.tsx
 *
 * Central launchpad for filing grievances at North-Eastern Hill University.
 * Presents two distinct reporting channels:
 *  1. Standard Structured Form — category, GPS, and word-validated fields.
 *  2. AI Assistant Reporter — natural language conversational reporting.
 */

import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import Ionicons from '@expo/vector-icons/Ionicons';
import { ScreenWrapper } from '@/components/layout/ScreenWrapper';
import { Header } from '@/components/layout/Header';
import { Card } from '@/components/common/Card';
import { Badge } from '@/components/common/Badge';
import { COLORS, TYPOGRAPHY, SPACING, RADIUS } from '@/constants/theme';

export default function ReportHubScreen() {
  const router = useRouter();

  return (
    <ScreenWrapper scrollable={false} backgroundColor={COLORS.gray50}>
      <Header title="Report Campus Issue" subtitle="North-Eastern Hill University Grievance Cell" />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionHeading}>Choose how you'd like to report</Text>

        {/* Reporting Option 1: Standard Form */}
        <Card
          variant="elevated"
          padding="lg"
          onPress={() => router.push('/(app)/report/form')}
          style={styles.channelCard}
        >
          <View style={styles.channelHeader}>
            <View style={[styles.channelIconBox, { backgroundColor: COLORS.primarySubtle }]}>
              <Ionicons name="document-text" size={24} color={COLORS.primary} />
            </View>
            <View style={styles.channelTitleWrapper}>
              <View style={styles.badgeRow}>
                <Text style={styles.channelTitle}>Standard Form</Text>
                <Badge label="Recommended" variant="primary" size="sm" />
              </View>
              <Text style={styles.channelMeta}>5 official categories & 18 subcategories</Text>
            </View>
          </View>

          <Text style={styles.channelDescription}>
            Pick the exact department or hostel location from verified NEHU Shillong suggestions and submit directly.
          </Text>

          <View style={styles.actionButtonRow}>
            <Text style={styles.actionButtonText}>Open Form</Text>
            <Ionicons name="arrow-forward" size={16} color={COLORS.primary} />
          </View>
        </Card>

        {/* Reporting Option 2: AI Assistant */}
        <Card
          variant="elevated"
          padding="lg"
          onPress={() => router.push('/(app)/report/chatbot')}
          style={[styles.channelCard, styles.aiChannelCard]}
        >
          <View style={styles.channelHeader}>
            <View style={[styles.channelIconBox, { backgroundColor: COLORS.accentLight }]}>
              <Ionicons name="chatbubbles" size={24} color={COLORS.accent} />
            </View>
            <View style={styles.channelTitleWrapper}>
              <View style={styles.badgeRow}>
                <Text style={styles.channelTitle}>AI Assistant</Text>
                <Badge label="AI" variant="secondary" size="sm" />
              </View>
              <Text style={styles.channelMeta}>Fast conversational drafting</Text>
            </View>
          </View>

          <Text style={styles.channelDescription}>
            Describe your issue in everyday words. The assistant identifies the category, location, and drafts your report for 1-tap review.
          </Text>

          <View style={styles.actionButtonRow}>
            <Text style={[styles.actionButtonText, { color: '#B45309' }]}>Start Chat</Text>
            <Ionicons name="arrow-forward" size={16} color="#B45309" />
          </View>
        </Card>

        {/* Compact Administrative SLA Footer */}
        <View style={styles.infoBanner}>
          <Ionicons name="shield-checkmark-outline" size={16} color={COLORS.primary} />
          <Text style={styles.infoBannerText}>
            Typical turnaround is 3–7 working days. Urgent campus security help: 0364-272-1000.
          </Text>
        </View>
      </ScrollView>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    paddingHorizontal: SPACING.base,
    paddingTop: SPACING.base,
    paddingBottom: SPACING.xxxl,
  },
  sectionHeading: {
    fontFamily: TYPOGRAPHY.fontFamily.bold,
    fontSize: TYPOGRAPHY.fontSize.base,
    color: COLORS.gray900,
    marginBottom: SPACING.md,
  },
  channelCard: {
    marginBottom: SPACING.base,
    borderWidth: 1.5,
    borderColor: COLORS.gray200,
    borderRadius: RADIUS.lg,
  },
  aiChannelCard: {
    borderColor: '#FED7AA',
    backgroundColor: '#FFFCF7',
  },
  channelHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  channelIconBox: {
    width: 48,
    height: 48,
    borderRadius: RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  channelTitleWrapper: {
    flex: 1,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 2,
  },
  channelTitle: {
    fontFamily: TYPOGRAPHY.fontFamily.bold,
    fontSize: TYPOGRAPHY.fontSize.md,
    color: COLORS.gray900,
  },
  channelMeta: {
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    fontSize: 11,
    color: COLORS.gray500,
  },
  channelDescription: {
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    fontSize: TYPOGRAPHY.fontSize.xs + 1,
    color: COLORS.gray600,
    lineHeight: 18,
    marginBottom: SPACING.md,
  },
  actionButtonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 4,
    paddingTop: SPACING.xs,
  },
  actionButtonText: {
    fontFamily: TYPOGRAPHY.fontFamily.semiBold,
    fontSize: TYPOGRAPHY.fontSize.sm,
    color: COLORS.primary,
  },
  infoBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    backgroundColor: COLORS.primarySubtle,
    borderRadius: RADIUS.lg,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm + 2,
    marginTop: SPACING.xs,
    borderWidth: 1,
    borderColor: '#BFDBFE',
  },
  infoBannerText: {
    flex: 1,
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    fontSize: 12,
    color: COLORS.gray700,
    lineHeight: 17,
  },
});
