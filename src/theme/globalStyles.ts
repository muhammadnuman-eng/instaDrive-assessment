import { StyleSheet } from 'react-native';
import { palette } from './palette';
import { spacing } from './spacing';
import { rfs, rh } from './responsive';
import { typography } from './typography';

export const globalStyles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: palette.bg,
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  card: {
    backgroundColor: palette.surface,
    borderRadius: 14,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: palette.border,
  },
  heading: {
    fontSize: rfs(22),
    fontFamily: typography.bold,
    color: palette.textPrimary,
  },
  subheading: {
    fontSize: rfs(14),
    fontFamily: typography.regular,
    color: palette.textSecondary,
    marginTop: rh(spacing.xs),
  },
});

