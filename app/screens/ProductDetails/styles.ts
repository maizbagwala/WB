import {Platform, StyleSheet} from 'react-native';
import Utils from '~/utils';
import Config from '~/config';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Config.AppStyles.color.COLOR_WHITE,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: Utils.normalize(19),
  },
  iconBack: {
    height: Utils.normalize(16),
    width: Utils.normalize(18),
  },
  backButton: {
    height: Utils.normalize(29),
    width: Utils.normalize(31),
    justifyContent: 'center',
    marginLeft: Utils.normalize(33),
  },
  rightImage: {
    height: Utils.normalize(24),
    width: Utils.normalize(24),
  },
  rightButton: {
    height: Utils.normalize(24),
    width: Utils.normalize(24),
    marginRight: Utils.normalize(31),
  },
  productImage: {
    height: Utils.normalize(150),
    width: Utils.normalize(150),
    alignSelf: 'center',
    marginVertical: Utils.normalize(10),
  },
  body: {
    paddingHorizontal: Utils.normalize(16),
  },
  productPrescription: {
    borderWidth: Utils.normalize(1),
    flexDirection: 'row',
    paddingVertical: Utils.normalize(27),
    paddingHorizontal: Utils.normalize(19),
    borderColor: Config.AppStyles.color.COLOR_GREEN,
  },
  productPrescriptionTextContainer: {
    flex: 1,
  },
  prescriptionTitle: {
    fontFamily: Config.AppStyles.font.FONT_REGULAR,
    fontWeight: '800',
    fontSize: Utils.normalize(24),
    color: Config.AppStyles.color.COLOR_GREEN,
    marginBottom: Utils.normalize(10),
  },
  prescriptionDescription: {
    fontFamily: Config.AppStyles.font.FONT_REGULAR,
    fontWeight: '600',
    fontSize: Utils.normalize(20),
    color: Config.AppStyles.color.COLOR_GREEN,
    marginBottom: Utils.normalize(10),
    paddingRight: Utils.normalize(29),
  },
  prescriptionLink: {
    textDecorationLine: 'underline',
    color: Config.AppStyles.color.COLOR_GREEN,
    fontWeight: '500',
    fontSize: Utils.normalize(14),
    fontFamily: Config.AppStyles.font.FONT_REGULAR,
  },
  icon: {
    height: Utils.normalize(29),
    width: Utils.normalize(29),
    marginRight: Utils.normalize(19),
  },
  linkIcon: {
    height: Utils.normalize(13.5),
    width: Utils.normalize(13.5),
    marginLeft: Utils.normalize(12.5),
  },
  linkIcon2: {
    height: Utils.normalize(13.5),
    width: Utils.normalize(13.5),
    marginRight: Utils.normalize(12.5),
    marginTop: Utils.normalize(20),
  },
  linkRow: {
    flexDirection: 'row',
  },
  productTitle: {
    marginTop: Utils.normalize(20),
    marginBottom: Utils.normalize(10),
    color: Config.AppStyles.color.COLOR_TEXT_PRIMARY,
    fontWeight: '600',
    fontFamily: Config.AppStyles.font.FONT_REGULAR,
    fontSize: Utils.normalize(20),
  },
  productDescription: {
    marginBottom: Utils.normalize(10),
    color: Config.AppStyles.color.COLOR_BLACK,
    fontWeight: '400',
    fontFamily: Config.AppStyles.font.FONT_REGULAR,
    fontSize: Utils.normalize(14),
  },
  productWebsite: {
    color: Config.AppStyles.color.COLOR_PRIMARY,
    fontWeight: '400',
    fontFamily: Config.AppStyles.font.FONT_REGULAR,
    fontSize: Utils.normalize(14),
    textDecorationLine: 'underline',
  },
  button: {
    marginTop: Utils.normalize(30),
  },
  button2: {
    marginTop: Utils.normalize(30),
    borderWidth: Utils.normalize(1),
    borderColor: Config.AppStyles.color.COLOR_PRIMARY,
    borderRadius: Utils.normalize(8),
  },
  button2Text: {
    color: Config.AppStyles.color.COLOR_PRIMARY,
    fontFamily:
      Platform.OS === 'android'
        ? Config.AppStyles.font.FONT_SEMIBOLD
        : Config.AppStyles.font.FONT_REGULAR,
  },
  searchAnotherText: {
    marginTop: Utils.normalize(20),
    color: Config.AppStyles.color.COLOR_PRIMARY,
    textDecorationLine: 'underline',
    fontFamily: Config.AppStyles.font.FONT_REGULAR,
    fontWeight: '400',
    fontSize: Utils.normalize(14),
  },
  buttonContainer: {
    marginTop: Utils.normalize(13),
  },
});
