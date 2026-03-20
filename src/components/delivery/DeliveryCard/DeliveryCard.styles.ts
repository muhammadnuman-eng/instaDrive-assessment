import { StyleSheet } from 'react-native';
import { palette } from '../../../theme/palette';
import { spacing } from '../../../theme/spacing';
import { rfs } from '../../../theme/responsive';
import { typography } from '../../../theme/typography';

export const styles = StyleSheet.create({
  card: {
    backgroundColor: '#1A102C',
    borderWidth: 1,
    borderColor: palette.border,
    borderRadius: 14,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  orderId: {
    fontSize: rfs(13),
    color: palette.textSecondary,
    fontFamily: typography.semibold,
  },
  status: {
    fontSize: rfs(12),
    fontFamily: typography.bold,
    textTransform: 'uppercase',
  },
  pending: {
    color: palette.warning,
  },
  delivered: {
    color: palette.success,
  },
  customer: {
    fontSize: rfs(16),
    fontFamily: typography.bold,
    color: palette.textPrimary,
    marginBottom: 4,
  },
  address: {
    fontSize: rfs(13),
    fontFamily: typography.regular,
    color: palette.textSecondary,
    marginBottom: 10,
  },
  actionButton: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 7,
    backgroundColor: palette.primarySoft,
    borderRadius: 10,
  },
  actionLabel: {
    fontSize: rfs(12),
    fontFamily: typography.bold,
    color: palette.primary,
  },
});

