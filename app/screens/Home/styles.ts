import {Platform, StyleSheet} from 'react-native';
import Utils from '~/utils';
import Config from '~/config';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Config.AppStyles.color.COLOR_WHITE,
  },
  body: {
    flex: 1,
  },
  bodyContainer: {
    marginHorizontal: Utils.normalize(16),
  },
  sportText: {
    color: Config.AppStyles.color.COLOR_PRIMARY,
    fontFamily: Config.AppStyles.font.FONT_REGULAR,
    fontSize: Utils.normalize(30),
    fontWeight: '400',
    marginTop:
      Platform.OS === 'ios' ? Utils.normalize(26) : Utils.normalize(36),
    alignSelf: 'center',
  },
  getStarted: {
    color: Config.AppStyles.color.COLOR_PRIMARY,
    fontFamily: Config.AppStyles.font.FONT_REGULAR,
    fontSize: Utils.normalize(30),
    fontWeight: '700',
    marginTop:
      Platform.OS === 'ios' ? Utils.normalize(26) : Utils.normalize(36),
    alignSelf: 'center',
  },
  image: {
    height: Utils.normalize(175),
    marginTop:
      Platform.OS === 'ios' ? Utils.normalize(30) : Utils.normalize(40),
  },
  scanButton: {
    marginTop:
      Platform.OS === 'ios' ? Utils.normalize(40) : Utils.normalize(50),
  },
  searchButton: {
    marginTop:
      Platform.OS === 'ios' ? Utils.normalize(20) : Utils.normalize(30),
    borderRadius: Utils.normalize(8),
    backgroundColor: Config.AppStyles.color.COLOR_INPUT_BG,
    height: Utils.normalize(44),
    alignItems: 'center',
    flexDirection: 'row',
    paddingLeft: Utils.normalize(18),
  },
  searchIcon: {
    height: Utils.normalize(17),
    width: Utils.normalize(17),
    marginHorizontal: Utils.normalize(18),
  },
  searchButtonText: {
    color: Config.AppStyles.color.COLOR_TEXT_PRIMARY,
  },
  text: {
    fontFamily: Config.AppStyles.font.FONT_REGULAR,
    fontWeight: '400',
    fontSize: Utils.normalize(17),
    color: Config.AppStyles.color.COLOR_TEXT_PRIMARY,
    marginTop:
      Platform.OS === 'ios' ? Utils.normalize(20) : Utils.normalize(30),
  },
  collapsibleView: {
    backgroundColor: Config.AppStyles.color.COLOR_INPUT_BG,
  },
  collapsibleText1: {
    marginTop: Utils.normalize(17),
    fontFamily:
      Platform.OS === 'ios'
        ? Config.AppStyles.font.FONT_REGULAR
        : Config.AppStyles.font.FONT_SEMIBOLD,
    fontWeight: '600',
    fontSize: Utils.normalize(18),
    color: Config.AppStyles.color.COLOR_TEXT_PRIMARY,
    textAlign: 'center',
    lineHeight: Utils.normalize(32),
  },
  collapsibleText2: {
    marginTop: Utils.normalize(3),
    fontFamily: Config.AppStyles.font.FONT_REGULAR,
    fontWeight: '400',
    fontSize: Utils.normalize(18),
    color: Config.AppStyles.color.COLOR_TEXT_PRIMARY,
    textAlign: 'center',
    lineHeight: Utils.normalize(22),
    marginHorizontal: Utils.normalize(35),
    marginBottom: Utils.normalize(18),
  },
  btnGetAssistance: {
    borderRadius: Utils.normalize(16),
    borderWidth: 1,
    borderColor: Config.AppStyles.color.COLOR_GREEN,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Utils.normalize(11.5),
    marginHorizontal: Utils.normalize(16),
    marginBottom: Utils.normalize(36),
  },
  ic_btnGetAssistance: {
    height: Utils.normalize(20),
    width: Utils.normalize(20),
    marginRight: Utils.normalize(15),
  },
  btnGetAssistanceText: {
    fontFamily: Config.AppStyles.font.FONT_REGULAR,
    color: Config.AppStyles.color.COLOR_GREEN,
    fontSize: Utils.normalize(17),
    fontWeight: '500',
    lineHeight: Utils.normalize(21.08),
  },
  savedSearches: {
    marginTop:
      Platform.OS === 'ios' ? Utils.normalize(20) : Utils.normalize(30),
  },
  historyButton: {
    alignSelf: 'center',
    marginTop:
      Platform.OS === 'ios' ? Utils.normalize(20) : Utils.normalize(30),
  },
  historyIcon: {
    tintColor: Config.AppStyles.color.COLOR_PRIMARY,
    marginRight: Utils.normalize(10),
  },
  historyText: {
    fontWeight: '600',
    fontSize: Utils.normalize(20),
  },
});
