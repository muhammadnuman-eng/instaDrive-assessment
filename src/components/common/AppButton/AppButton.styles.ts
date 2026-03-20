import { StyleSheet } from 'react-native';
import { rfs, rh } from '../../../theme/responsive';
import { typography } from '../../../theme/typography';

export const styles = StyleSheet.create({
  button: {
    height: rh(48),
    borderRadius: 12,
    overflow: 'hidden',
  },
  gradient: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  disabled: {
    opacity: 0.6,
  },
  label: {
    color: '#FFFFFF',
    fontSize: rfs(15),
    fontFamily: typography.bold,
  },
});

