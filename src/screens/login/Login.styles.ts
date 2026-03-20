import { StyleSheet } from 'react-native';
import { palette } from '../../theme/palette';
import { spacing } from '../../theme/spacing';
import { rfs, rh } from '../../theme/responsive';
import { typography } from '../../theme/typography';

export const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  title: {
    fontSize: rfs(28),
    fontFamily: typography.extraBold,
    color: palette.textPrimary,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: rfs(14),
    fontFamily: typography.regular,
    color: palette.textSecondary,
    textAlign: 'center',
    marginTop: rh(spacing.xs),
    marginBottom: rh(spacing.xl),
  },
  formCard: {
    backgroundColor: '#1A102C',
    borderRadius: 16,
    borderColor: palette.border,
    borderWidth: 1,
    padding: spacing.md,
    gap: spacing.sm,
  },
  error: {
    fontSize: rfs(13),
    fontFamily: typography.regular,
    color: palette.danger,
  },
});

