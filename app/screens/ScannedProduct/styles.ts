import {StyleSheet} from 'react-native';
import Config from '~/config';
import Utils from '~/utils';

export const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: 'transparent'},
  body: {flex: 1},
  mainText: {
    marginTop: Utils.normalize(40),
    fontFamily: Config.AppStyles.font.FONT_REGULAR,
    fontWeight: '600',
    fontSize: Utils.normalize(24),
    color: Config.AppStyles.color.COLOR_TEXT_PRIMARY,
    marginHorizontal: Utils.normalize(16),
  },
  singleProductContainer: {
    flexDirection: 'row',
    marginTop: Utils.normalize(40),
    paddingHorizontal: Utils.normalize(16),
  },
  column: {
    flex: 1,
    justifyContent: 'center',
  },
  productImage: {
    height: Utils.normalize(194),
    width: Utils.normalize(194),
  },
  productName: {
    fontFamily: Config.AppStyles.font.FONT_REGULAR,
    fontWeight: '600',
    fontSize: Utils.normalize(20),
    color: Config.AppStyles.color.COLOR_TEXT_PRIMARY,
  },
  productDescription: {
    marginTop: Utils.normalize(5),
    fontFamily: Config.AppStyles.font.FONT_REGULAR,
    fontWeight: '400',
    fontSize: Utils.normalize(14),
    color: Config.AppStyles.color.COLOR_BLACK,
    lineHeight: Utils.normalize(19.6),
  },
  buttonContainer: {
    flexDirection: 'row',
    marginTop: Utils.normalize(28),
    marginBottom: Utils.normalize(30),
    marginHorizontal: Utils.normalize(16),
  },
  borderButton: {
    flex: 1,
    borderWidth: 1,
    borderRadius: Utils.normalize(8),
    borderColor: Config.AppStyles.color.COLOR_TEXT_BUTTON,
  },
  borderButtonText: {
    color: Config.AppStyles.color.COLOR_TEXT_BUTTON,
  },
  button: {
    borderWidth: 1,
    flex: 1,
    borderRadius: Utils.normalize(9),
    borderColor: Config.AppStyles.color.COLOR_PRIMARY,
  },
  recommendedContainer: {
    paddingTop: Utils.normalize(30),
    backgroundColor: Config.AppStyles.color.COLOR_LIGHT_BG,
    paddingHorizontal: Utils.normalize(16),
    flex: 1,
  },
  recommendTitleContainer: {
    flexDirection: 'row',
  },
  icon: {
    height: Utils.normalize(17),
    width: Utils.normalize(35),
    marginRight: Utils.normalize(9),
  },
  recommendTitleText: {
    fontFamily: Config.AppStyles.font.FONT_REGULAR,
    fontWeight: '700',
    fontSize: Utils.normalize(17),
    color: Config.AppStyles.color.COLOR_BLACK,
  },
  list: {
    marginTop: Utils.normalize(19),
  },
  scrollView: {
    flex: 1,
    backgroundColor: Config.AppStyles.color.COLOR_WHITE,
  },
  columnWrapper: {justifyContent: 'space-between'},
});
