import { StyleSheet } from 'react-native';
import { palette } from '../../../theme/palette';
import { rfs, rh } from '../../../theme/responsive';
import { typography } from '../../../theme/typography';

export const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 12,
  },
  label: {
    fontSize: rfs(13),
    fontFamily: typography.semibold,
    color: palette.textSecondary,
    marginBottom: 6,
  },
  input: {
    height: rh(46),
    borderRadius: 12,
    borderWidth: 1,
    borderColor: palette.border,
    paddingHorizontal: 12,
    backgroundColor: '#1F1433',
    color: palette.textPrimary,
    fontFamily: typography.regular,
  },
  error: {
    marginTop: 6,
    fontSize: rfs(12),
    fontFamily: typography.regular,
    color: palette.danger,
  },
});

