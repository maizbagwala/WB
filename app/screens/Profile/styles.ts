import {Platform, StyleSheet} from 'react-native';
import Config from '~/config';
import Utils from '~/utils';

export const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: Config.AppStyles.color.COLOR_WHITE},
  flex1: {flex: 1},
  body: {
    flex: 1,
    paddingHorizontal: Utils.normalize(16),
    paddingTop: Utils.normalize(40),
  },
  title: {
    fontFamily:
      Platform.OS === 'android'
        ? Config.AppStyles.font.FONT_SEMIBOLD
        : Config.AppStyles.font.FONT_REGULAR,
    fontWeight: '600',
    fontSize: Utils.normalize(24),
    color: Config.AppStyles.color.COLOR_TEXT_PRIMARY,
  },
  deleteButton: {
    marginBottom: Utils.normalize(20),
  },
  deleteText: {
    fontFamily: Config.AppStyles.font.FONT_REGULAR,
    fontWeight: '600',
    fontSize: Utils.normalize(18),
    color: Config.AppStyles.color.COLOR_PRIMARY,
  },
  profileItemContainer: {
    flexDirection: 'row',
    marginBottom: Utils.normalize(10),
  },
  profileItemLabel: {
    flex: 1,
    fontFamily:
      Platform.OS === 'android'
        ? Config.AppStyles.font.FONT_SEMIBOLD
        : Config.AppStyles.font.FONT_REGULAR,
    fontWeight: '600',
    fontSize: Utils.normalize(16),
    color: Config.AppStyles.color.COLOR_TEXT_PRIMARY,
  },
  profileItemValue: {
    flex: 1,
    fontFamily: Config.AppStyles.font.FONT_REGULAR,
    fontSize: Utils.normalize(16),
    color: Config.AppStyles.color.COLOR_TEXT_PRIMARY,
    fontWeight: '400',
  },
  button: {
    marginTop: Utils.normalize(50),
    borderWidth: Utils.normalize(1),
    borderColor: Config.AppStyles.color.COLOR_PRIMARY,
    borderRadius: Utils.normalize(8),
  },
  buttonText: {
    color: Config.AppStyles.color.COLOR_PRIMARY,
    fontFamily:
      Platform.OS === 'android'
        ? Config.AppStyles.font.FONT_SEMIBOLD
        : Config.AppStyles.font.FONT_REGULAR,
  },
  rowContainer: {
    flexDirection: 'row',
    marginBottom: Utils.normalize(60),
    justifyContent: 'space-between',
  },
  changePassword: {
    alignSelf: 'center',
    marginTop: Utils.normalize(30),
  },
});
