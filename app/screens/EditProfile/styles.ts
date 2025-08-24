import {StyleSheet} from 'react-native';
import Config from '~/config';
import Utils from '~/utils';

export const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: Config.AppStyles.color.COLOR_WHITE},
  body: {
    marginHorizontal: Utils.normalize(16),
    flex: 1,
  },
  inputMargin: {
    marginTop: Utils.normalize(20),
  },
  rowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rowItemText: {
    color: Config.AppStyles.color.COLOR_TEXT_PRIMARY,
    fontFamily: Config.AppStyles.font.FONT_REGULAR,
    fontSize: Utils.normalize(17),
    fontWeight: '400',
    flex: 1,
  },
  rowItemSwitch: {
    transform: [{scale: 0.7}],
  },
  centerImage: {
    marginTop: Utils.normalize(-44),
    height: Utils.normalize(70),
    width: Utils.normalize(70),
    alignSelf: 'center',
    marginBottom: Utils.normalize(20),
  },
  text1: {
    alignSelf: 'center',
    marginBottom: Utils.normalize(20),
    fontFamily: Config.AppStyles.font.FONT_REGULAR,
    fontWeight: '700',
    color: Config.AppStyles.color.COLOR_TEXT_PRIMARY,
    fontSize: Utils.normalize(24),
  },
  text2: {
    alignSelf: 'center',
    marginBottom: Utils.normalize(40),
    textAlign: 'center',
    fontFamily: Config.AppStyles.font.FONT_REGULAR,
    fontSize: Utils.normalize(16),
    color: Config.AppStyles.color.COLOR_TEXT_PRIMARY,
    fontWeight: '400',
    marginHorizontal: Utils.normalize(14),
  },
});
