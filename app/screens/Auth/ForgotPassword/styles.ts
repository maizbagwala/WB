import {StyleSheet} from 'react-native';
import Utils from '~/utils';
import Config from '~/config';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Config.AppStyles.color.COLOR_WHITE,
  },
  flex1: {
    flex: 1,
  },
  header: {
    height: Utils.normalize(236),
    width: '100%',
  },
  bgImage: {
    height: Utils.normalize(236),
  },
  logo: {
    width: '100%',
    height: Utils.normalize(34),
    marginTop: Utils.normalize(91),
  },
  appName: {
    fontSize: Utils.normalize(36),
    fontWeight: '700',
    textAlign: 'center',
    fontFamily: Config.AppStyles.font.FONT_REGULAR,
    color: Config.AppStyles.color.COLOR_TEXT_WHITE,
    marginTop: Utils.normalize(10),
  },
  headerText: {
    fontSize: Utils.normalize(16),
    fontWeight: '500',
    textAlign: 'center',
    fontFamily: Config.AppStyles.font.FONT_REGULAR,
    color: Config.AppStyles.color.COLOR_WHITE,
    marginBottom: Utils.normalize(37),
  },
  body: {
    flex: 1,
    marginTop: Utils.normalize(60),
    marginHorizontal: Utils.normalize(16),
  },
  button: {
    marginTop: Utils.normalize(65),
  },
  loginButton: {
    marginTop: Utils.normalize(32),
    borderWidth: Utils.normalize(1),
    borderColor: Config.AppStyles.color.COLOR_PRIMARY,
    borderRadius: Utils.normalize(8),
    marginBottom: Utils.normalize(62),
  },
  loginButtonText: {
    color: Config.AppStyles.color.COLOR_PRIMARY,
  },
  // link send page style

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
