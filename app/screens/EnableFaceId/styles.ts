import {StyleSheet} from 'react-native';
import Config from '~/config';
import Utils from '~/utils';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Config.AppStyles.color.COLOR_WHITE,
  },
  body: {
    paddingHorizontal: Utils.normalize(16),
  },
  icon: {
    marginTop: Utils.normalize(124),
    height: Utils.normalize(70),
    width: Utils.normalize(70),
    alignSelf: 'center',
  },
  enableButton: {
    marginTop: Utils.normalize(40),
  },
  button2: {
    borderWidth: Utils.normalize(1),
    borderColor: Config.AppStyles.color.COLOR_PRIMARY,
    borderRadius: Utils.normalize(8),
    marginTop: Utils.normalize(20),
  },
  button2Text: {
    color: Config.AppStyles.color.COLOR_PRIMARY,
  },
  text1: {
    fontFamily: Config.AppStyles.font.FONT_REGULAR,
    fontWeight: '700',
    fontSize: Utils.normalize(24),
    color: Config.AppStyles.color.COLOR_PRIMARY,
    alignSelf: 'center',
    marginTop: Utils.normalize(20),
  },
  text2: {
    fontFamily: Config.AppStyles.font.FONT_REGULAR,
    fontWeight: '500',
    fontSize: Utils.normalize(20),
    color: Config.AppStyles.color.COLOR_TEXT_PRIMARY,
    textAlign: 'center',
    marginTop: Utils.normalize(20),
    marginHorizontal: Utils.normalize(20),
  },
  text3: {
    fontFamily: Config.AppStyles.font.FONT_REGULAR,
    fontSize: Utils.normalize(16),
    color: Config.AppStyles.color.COLOR_TEXT_PRIMARY,
    fontWeight: '400',
    textAlign: 'center',
    marginTop: Utils.normalize(20),
    marginHorizontal: Utils.normalize(14),
  },
});
