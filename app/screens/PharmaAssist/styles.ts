import {StyleSheet} from 'react-native';
import Config from '~/config';
import Utils from '~/utils';

export const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: Config.AppStyles.color.COLOR_WHITE},
  body: {
    paddingHorizontal: Utils.normalize(16),
  },
  marginInput: {
    marginBottom: Utils.normalize(20),
  },
  text1: {
    fontSize: Utils.normalize(24),
    fontWeight: '700',
    fontFamily: Config.AppStyles.font.FONT_REGULAR,
    color: Config.AppStyles.color.COLOR_TEXT_PRIMARY,
    marginTop: Utils.normalize(40),
  },
  text2: {
    fontSize: Utils.normalize(18),
    fontWeight: '400',
    fontFamily: Config.AppStyles.font.FONT_REGULAR,
    color: Config.AppStyles.color.COLOR_TEXT_PRIMARY,
    marginTop: Utils.normalize(19),
    marginBottom: Utils.normalize(20),
  },
  modalContainer: {
    backgroundColor: Config.AppStyles.color.COLOR_WHITE,
    flexDirection: 'row',
    paddingVertical: Utils.normalize(27),
    paddingLeft: Utils.normalize(19),
    paddingRight: Utils.normalize(30),
  },
  disclaimerIcon: {
    height: Utils.normalize(25),
    width: Utils.normalize(29),
    marginRight: Utils.normalize(19),
  },
  columnView: {
    flex: 1,
  },
  disclaimerTitle: {
    fontFamily: Config.AppStyles.font.FONT_REGULAR,
    fontWeight: '800',
    fontSize: Utils.normalize(24),
    lineHeight: Utils.normalize(22),
    color: Config.AppStyles.color.COLOR_TEXT_PRIMARY,
  },
  disclaimerContent: {
    marginVertical: Utils.normalize(15),
    fontFamily: Config.AppStyles.font.FONT_REGULAR,
    fontWeight: '400',
    fontSize: Utils.normalize(18),
    lineHeight: Utils.normalize(22),
    color: Config.AppStyles.color.COLOR_TEXT_PRIMARY,
  },
});
