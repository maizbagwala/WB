import {StyleSheet} from 'react-native';
import Config from '~/config';
import Utils from '~/utils';

export const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: Config.AppStyles.color.COLOR_WHITE},
  header: {
    height: Utils.normalize(283),
    width: '100%',
  },
  body: {
    marginHorizontal: Utils.normalize(16),
  },
  text: {
    fontFamily: Config.AppStyles.font.FONT_REGULAR,
    fontWeight: '500',
    fontSize: Utils.normalize(17),
    color: Config.AppStyles.color.COLOR_TEXT_PRIMARY,
    marginTop: Utils.normalize(43),
  },
  inputMargin: {
    marginTop: Utils.normalize(20),
  },
  checkboxText: {
    fontFamily: Config.AppStyles.font.FONT_REGULAR,
    fontWeight: '500',
    fontSize: Utils.normalize(17),
    color: Config.AppStyles.color.COLOR_TEXT_PRIMARY,
    flex: 1,
  },
  checkbox: {
    marginBottom: Utils.normalize(10),
  },
  button: {
    marginTop: Utils.normalize(20),
  },
  buttonDisabled: {
    backgroundColor: Config.AppStyles.color.COLOR_DISABLE,
    borderRadius: Utils.normalize(8),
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
  termsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  termsText: {
    color: Config.AppStyles.color.COLOR_PRIMARY,
    textDecorationLine: 'none',
  },
  imageStyle: {
    borderRadius: Utils.normalize(8),
    flex: 1,
  },
  label: {
    color: Config.AppStyles.color.COLOR_WHITE,
    textAlign: 'center',
    fontSize: Utils.normalize(17),
    fontWeight: '600',
    fontFamily: Config.AppStyles.font.FONT_REGULAR,
  },
  containerButton: {
    borderRadius: Utils.normalize(8),
    height: Utils.normalize(44),
    alignContent: 'center',
    justifyContent: 'center',
  },
});
