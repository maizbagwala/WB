import Utils from '~/utils';
import {Platform, StyleSheet} from 'react-native';
import Config from '~/config';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Config.AppStyles.color.COLOR_WHITE,
  },
  header: {
    height: Utils.normalize(236),
    width: '100%',
  },
  bgImage: {
    height: Utils.normalize(236),
  },
  appName: {
    fontSize: Utils.normalize(36),
    fontWeight: '700',
    textAlign: 'center',
    fontFamily: Config.AppStyles.font.FONT_REGULAR,
    color: Config.AppStyles.color.COLOR_TEXT_WHITE,
    marginTop: Utils.normalize(10),
  },
  loginText: {
    fontSize: Utils.normalize(16),
    fontWeight: '500',
    textAlign: 'center',
    fontFamily: Config.AppStyles.font.FONT_REGULAR,
    color: Config.AppStyles.color.COLOR_WHITE,
    marginBottom: Utils.normalize(37),
  },
  logo: {
    width: '100%',
    height: Utils.normalize(34),
    marginTop: Utils.normalize(91),
  },
  body: {
    marginLeft: Utils.normalize(16),
    marginRight: Utils.normalize(16),
    flex: 1,
    paddingTop: Utils.normalize(33),
  },
  input: {
    marginBottom: Utils.normalize(20),
  },
  loginButton: {
    marginTop: Utils.normalize(65),
  },
  forgotPassword: {
    alignSelf: 'flex-end',
    marginTop: Utils.normalize(32),
  },
  registerButton: {
    marginTop: Utils.normalize(32),
    borderWidth: Utils.normalize(1),
    borderColor: Config.AppStyles.color.COLOR_PRIMARY,
    borderRadius: Utils.normalize(8),
  },
  registerButtonText: {
    color: Config.AppStyles.color.COLOR_PRIMARY,
    fontFamily:
      Platform.OS === 'android'
        ? Config.AppStyles.font.FONT_SEMIBOLD
        : Config.AppStyles.font.FONT_REGULAR,
  },
  facebookButton: {
    marginTop: Utils.normalize(20),
    borderRadius: Utils.normalize(8),
    backgroundColor: Config.AppStyles.color.COLOR_FACEBOOK,
  },
  googleButton: {
    marginTop: Utils.normalize(20),
    borderRadius: Utils.normalize(8),
  },
  appleButton: {
    marginTop: Utils.normalize(20),
    borderRadius: Utils.normalize(8),
    backgroundColor: Config.AppStyles.color.COLOR_BLACK,
  },
  googleButtonText: {
    color: Config.AppStyles.color.COLOR_TEXT_PRIMARY,
    textAlign: 'center',
    fontSize: Utils.normalize(17),
    fontWeight: '600',
    fontFamily: Config.AppStyles.font.FONT_REGULAR,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: Utils.normalize(8),
    shadowColor: 'black',
    shadowOffset: {
      width: Utils.normalize(0),
      height: Utils.normalize(2),
    },
    shadowOpacity: 0.1,
    shadowRadius: Utils.normalize(10),
    elevation: Utils.normalize(2),
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontFamily: Config.AppStyles.font.FONT_REGULAR,
    fontWeight: '500',
    fontSize: Utils.normalize(17),
    color: Config.AppStyles.color.COLOR_TEXT_PRIMARY,
    marginTop: Utils.normalize(43),
  },
  button: {
    marginTop: Utils.normalize(20),
  },
});
