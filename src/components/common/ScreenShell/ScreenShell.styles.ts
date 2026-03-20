import { StyleSheet } from 'react-native';
import { globalStyles } from '../../../theme/globalStyles';
import { rh, rw } from '../../../theme/responsive';

export const styles = StyleSheet.create({
  screen: globalStyles.screen,
  gradient: {
    flex: 1,
  },
  content: globalStyles.content,
  centeredContent: {
    justifyContent: 'center',
    paddingBottom: rh(24),
  },
  maxWidthContainer: {
    width: '100%',
    maxWidth: rw(460),
    alignSelf: 'center',
  },
});

