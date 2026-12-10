/**
 * DraftReviewCard Component — src/components/chatbot/DraftReviewCard.tsx
 *
 * Canva-inspired review surface presented when the AI assistant has collected
 * all necessary grievance parameters (title, category, location, description).
 * Gives the student full visibility and control before official submission.
 */

import { View, Text, StyleSheet } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Card } from '@/components/common/Card';
import { Badge } from '@/components/common/Badge';
import { Button } from '@/components/common/Button';
import { getCategoryById, getSubcategoryById } from '@/constants/categories';
import type { DraftIssue } from '@/types/api.types';
import { COLORS, TYPOGRAPHY, SPACING, RADIUS } from '@/constants/theme';

export interface DraftReviewCardProps {
  readonly draft: DraftIssue;
  readonly onSubmit: () => void;
  readonly onKeepChatting?: () => void;
  readonly onReset?: () => void;
  readonly isSubmitting?: boolean;
}

export function DraftReviewCard({
  draft,
  onSubmit,
  onKeepChatting,
  onReset,
  isSubmitting = false,
}: DraftReviewCardProps) {
  const category = getCategoryById(draft.category);
  const categoryLabel = category ? category.label : draft.category.replace('_', ' ');
  const subcategory = draft.subcategory ? getSubcategoryById(draft.subcategory) : undefined;
  const subcategoryLabel = subcategory
    ? subcategory.label
    : draft.subcategory
      ? draft.subcategory.replace(/_/g, ' ')
      : null;

  // Determine issue display label
  const issueTypeLabel = draft.department ? 'Department' : draft.hostel ? 'Hostel' : categoryLabel;

  return (
    <Card variant="elevated" padding="md" style={styles.card}>
      {/* Header Banner */}
      <View style={styles.headerRow}>
        <View style={styles.sparkleCircle}>
          <Ionicons name="sparkles" size={16} color={COLORS.primary} />
        </View>
        <View style={styles.headerTextWrapper}>
          <Text style={styles.headerTitle}>Grievance Draft</Text>
          <Text style={styles.headerSubtitle}>
            Review extracted details before submitting
          </Text>
        </View>
        <Badge label="Ready" variant="success" size="sm" />
      </View>

      <View style={styles.divider} />

      {/* Structured Summary Grid */}
      <View style={styles.summaryGrid}>
        {/* Category & Subcategory Pills */}
        <View style={styles.pillsRow}>
          <Badge label={issueTypeLabel} variant="primary" size="sm" style={styles.pillShrink} />
          {subcategoryLabel && (
            <Badge label={subcategoryLabel} variant="neutral" size="sm" style={styles.pillShrink} />
          )}
        </View>

        {/* Department (if applicable) */}
        {draft.department && (
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Department</Text>
            <Text style={styles.summaryValueHighlight}>{draft.department}</Text>
          </View>
        )}

        {/* Hostel (if applicable) */}
        {draft.hostel && (
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Hostel</Text>
            <Text style={styles.summaryValueHighlight}>{draft.hostel}</Text>
          </View>
        )}

        {/* Draft Title & Problem Description */}
        <View style={styles.descriptionBox}>
          {draft.title ? (
            <Text style={styles.draftTitleText} numberOfLines={2}>
              {draft.title}
            </Text>
          ) : null}
          <Text style={styles.descriptionLabel}>Problem Description</Text>
          <Text style={styles.descriptionText}>{draft.description}</Text>
        </View>

        {/* Campus Location */}
        <View style={styles.locationContainer}>
          <Ionicons name="location" size={16} color={COLORS.primary} style={styles.locIcon} />
          <View style={styles.locationTextWrapper}>
            <Text style={styles.locationLabelText}>Official Location</Text>
            <Text style={styles.locationValueText}>{draft.location.label}</Text>
          </View>
        </View>
      </View>

      {/* Action Buttons */}
      <View style={styles.actionsContainer}>
        <Button
          title="Submit Issue"
          onPress={onSubmit}
          loading={isSubmitting}
          variant="primary"
          size="md"
          icon={<Ionicons name="paper-plane" size={16} color={COLORS.white} />}
        />

        <View style={styles.secondaryButtonsRow}>
          {onKeepChatting && (
            <Button
              title="Add More Details"
              onPress={onKeepChatting}
              disabled={isSubmitting}
              variant="outline"
              size="sm"
              style={styles.secondaryBtn}
            />
          )}

          {onReset && (
            <Button
              title="Start Over"
              onPress={onReset}
              disabled={isSubmitting}
              variant="ghost"
              size="sm"
              style={styles.secondaryBtn}
            />
          )}
        </View>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginVertical: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.gray200,
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.lg,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sparkleCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: COLORS.primarySubtle,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.sm,
  },
  headerTextWrapper: {
    flex: 1,
    marginRight: SPACING.xs,
  },
  headerTitle: {
    fontFamily: TYPOGRAPHY.fontFamily.bold,
    fontSize: TYPOGRAPHY.fontSize.sm + 1,
    color: COLORS.gray900,
  },
  headerSubtitle: {
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    fontSize: 11,
    color: COLORS.gray500,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.gray100,
    marginVertical: SPACING.sm + 2,
  },
  summaryGrid: {
    gap: SPACING.xs + 2,
    marginBottom: SPACING.xs,
  },
  pillsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.xs,
    marginBottom: SPACING.xxs,
  },
  pillShrink: {
    maxWidth: '100%',
  },
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.xxs,
    gap: SPACING.xs,
  },
  summaryLabel: {
    fontFamily: TYPOGRAPHY.fontFamily.semiBold,
    fontSize: TYPOGRAPHY.fontSize.xs,
    color: COLORS.gray700,
    minWidth: 90,
  },
  summaryValueHighlight: {
    fontFamily: TYPOGRAPHY.fontFamily.bold,
    fontSize: TYPOGRAPHY.fontSize.xs + 1,
    color: COLORS.primary,
  },
  locIcon: {
    marginTop: 2,
  },
  descriptionBox: {
    backgroundColor: COLORS.gray50,
    padding: SPACING.sm + 2,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.gray200,
    marginBottom: SPACING.sm,
  },
  draftTitleText: {
    fontFamily: TYPOGRAPHY.fontFamily.bold,
    fontSize: TYPOGRAPHY.fontSize.sm,
    color: COLORS.gray900,
    marginBottom: SPACING.xs,
  },
  descriptionLabel: {
    fontFamily: TYPOGRAPHY.fontFamily.semiBold,
    fontSize: 11,
    color: COLORS.gray500,
    marginBottom: 2,
  },
  descriptionText: {
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    fontSize: TYPOGRAPHY.fontSize.xs + 1,
    color: COLORS.gray800,
    lineHeight: 18,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primarySubtle,
    padding: SPACING.sm + 2,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: '#BFDBFE',
    marginBottom: SPACING.md,
    gap: SPACING.xs + 2,
  },
  locationTextWrapper: {
    flex: 1,
  },
  locationLabelText: {
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    fontSize: 11,
    color: COLORS.primary,
  },
  locationValueText: {
    fontFamily: TYPOGRAPHY.fontFamily.semiBold,
    fontSize: TYPOGRAPHY.fontSize.xs + 1,
    color: COLORS.primary,
  },
  actionsContainer: {
    gap: SPACING.xs + 2,
  },
  secondaryButtonsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: SPACING.sm,
    marginTop: 2,
  },
  secondaryBtn: {
    minWidth: 120,
  },
});
