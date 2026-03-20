import { StyleSheet } from 'react-native';
import { palette } from '../../../theme/palette';
import { rh } from '../../../theme/responsive';

export const styles = StyleSheet.create({
  wrapper: {
    height: rh(240),
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: palette.border,
    backgroundColor: '#1A102C',
  },
  webView: {
    flex: 1,
    backgroundColor: 'transparent',
  },
});

