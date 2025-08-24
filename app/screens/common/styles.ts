import {StyleSheet} from 'react-native';
import AppStyles from '~/config/styles.ts';
import Utils from '~/utils';

export const commonStyles = StyleSheet.create({
  statusBar: {
    width: '100%',
    backgroundColor: AppStyles.color.COLOR_PRIMARY,
  },
  hideIPadBar: {
    marginTop: Utils.isIPad() ? -Utils.normalize(26.8) : 0, // if we have not set ipad in supported destination
  },
  flex1: {
    flex: 1,
  },
});
