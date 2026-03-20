import { StyleSheet } from 'react-native';
import { palette } from '../../theme/palette';
import { spacing } from '../../theme/spacing';
import { rfs, rh } from '../../theme/responsive';
import { typography } from '../../theme/typography';

export const styles = StyleSheet.create({
  contentTopGap: {
    marginTop: rh(spacing.md),
  },
  title: {
    fontSize: rfs(24),
    fontFamily: typography.extraBold,
    color: palette.textPrimary,
    marginTop: rh(spacing.sm),
  },
  subtitle: {
    fontSize: rfs(14),
    fontFamily: typography.regular,
    color: palette.textSecondary,
    marginBottom: rh(spacing.md),
  },
  footer: {
    marginTop: rh(spacing.sm),
    gap: spacing.sm,
  },
  listContent: {
    paddingBottom: rh(8),
  },
});

