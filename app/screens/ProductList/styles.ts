import {StatusBar, StyleSheet} from 'react-native';
import Utils from '~/utils';
import Config from '~/config';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Config.AppStyles.color.COLOR_WHITE,
  },
  searchIcon: {
    height: Utils.normalize(17),
    width: Utils.normalize(17),
    marginHorizontal: Utils.normalize(18),
  },
  searchButtonText: {
    color: Config.AppStyles.color.COLOR_TEXT_PRIMARY,
  },
  searchButton: {
    marginTop: Utils.normalize(30),
    borderRadius: Utils.normalize(8),
    backgroundColor: Config.AppStyles.color.COLOR_INPUT_BG,
    height: Utils.normalize(44),
    alignItems: 'center',
    flexDirection: 'row',
    paddingLeft: Utils.normalize(18),
    marginHorizontal: Utils.normalize(16),
    marginBottom: Utils.normalize(25),
  },
  tabBar: {
    flexDirection: 'row',
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    padding: Utils.normalize(10),
  },
  tabContainer: {},
  tabText: {
    fontFamily: Config.AppStyles.font.FONT_REGULAR,
    fontWeight: '500',
    fontSize: Utils.normalize(17),
  },
  tabIndicator: {
    position: 'absolute',
    backgroundColor: Config.AppStyles.color.COLOR_PRIMARY,
    height: 2,
    width: '70%',
    bottom: 0,
  },
});
