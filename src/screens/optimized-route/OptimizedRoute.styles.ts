import { StyleSheet } from 'react-native';
import { palette } from '../../theme/palette';
import { spacing } from '../../theme/spacing';
import { rfs, rh } from '../../theme/responsive';
import { typography } from '../../theme/typography';

export const styles = StyleSheet.create({
  contentTopGap: {
    marginTop: rh(spacing.md),
  },
  scrollContent: {
    paddingBottom: rh(spacing.md),
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: rh(spacing.sm),
  },
  backButton: {
    marginRight: spacing.sm,
    paddingVertical: rh(2),
    paddingHorizontal: spacing.xs,
  },
  backIcon: {
    fontSize: rfs(24),
    fontFamily: typography.bold,
    color: palette.textPrimary,
  },
  title: {
    fontSize: rfs(24),
    fontFamily: typography.extraBold,
    color: palette.textPrimary,
  },
  subtitle: {
    fontSize: rfs(14),
    fontFamily: typography.regular,
    color: palette.textSecondary,
    marginBottom: rh(spacing.md),
  },
  mapCard: {
    backgroundColor: '#1A102C',
    borderRadius: 16,
    borderColor: palette.border,
    borderWidth: 1,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  mapLabel: {
    fontSize: rfs(13),
    fontFamily: typography.regular,
    color: palette.textSecondary,
  },
  mapValue: {
    fontSize: rfs(14),
    fontFamily: typography.semibold,
    color: palette.textPrimary,
    marginTop: 2,
    marginBottom: 6,
  },
  mapMeta: {
    marginTop: rh(8),
  },
  sectionTitle: {
    fontSize: rfs(16),
    fontFamily: typography.bold,
    color: palette.textPrimary,
    marginBottom: spacing.sm,
  },
  routeCard: {
    backgroundColor: '#1A102C',
    borderRadius: 12,
    borderColor: palette.border,
    borderWidth: 1,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  routeIndex: {
    fontSize: rfs(12),
    fontFamily: typography.bold,
    color: palette.primary,
    marginBottom: 4,
  },
  routeTitle: {
    fontSize: rfs(15),
    fontFamily: typography.bold,
    color: palette.textPrimary,
  },
  routeAddress: {
    fontSize: rfs(13),
    fontFamily: typography.regular,
    color: palette.textSecondary,
    marginVertical: 6,
  },
  routeMeta: {
    fontSize: rfs(12),
    fontFamily: typography.regular,
    color: palette.textSecondary,
  },
  routeAction: {
    marginTop: rh(6),
  },
  routeActionLabel: {
    fontSize: rfs(12),
    fontFamily: typography.bold,
    color: palette.accent,
  },
  listContent: {
    paddingBottom: rh(8),
  },
  stateText: {
    fontSize: rfs(13),
    fontFamily: typography.regular,
    color: palette.textSecondary,
    marginBottom: rh(8),
  },
  footer: {
    marginTop: rh(spacing.sm),
    rowGap: rh(spacing.sm),
  },
});

