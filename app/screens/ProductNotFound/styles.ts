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
    fontSize: Utils.normalize(16),
    fontWeight: '400',
    fontFamily: Config.AppStyles.font.FONT_REGULAR,
    color: Config.AppStyles.color.COLOR_TEXT_PRIMARY,
    marginBottom: Utils.normalize(14),
    textAlign: 'justify',
  },
  text3: {
    fontSize: Utils.normalize(14),
    fontWeight: '400',
    fontFamily: Config.AppStyles.font.FONT_REGULAR,
    color: Config.AppStyles.color.COLOR_BLACK,
    marginTop: Utils.normalize(17),
    marginBottom: Utils.normalize(26),
  },
  image: {
    marginVertical: Utils.normalize(16),
    alignSelf: 'center',
    height: Utils.normalize(296),
    // height: '100%',
    width: '100%',
    // backgroundColor: Config.AppStyles.color.COLOR_BLACK,
  },
  button: {
    marginHorizontal: Utils.normalize(16),
  },
  bold: {
    fontWeight: '700',
  },
  uploadLabel: {
    fontFamily: Config.AppStyles.font.FONT_REGULAR,
    fontSize: Utils.normalize(17),
    fontWeight: '400',
    color: Config.AppStyles.color.COLOR_TEXT_PRIMARY,
    marginBottom: Utils.normalize(10),
  },
  uploadTextView: {
    height: Utils.normalize(44),
    justifyContent: 'center',
    flex: 1,
  },
  uploadText: {
    fontFamily: Config.AppStyles.font.FONT_REGULAR,
    color: Config.AppStyles.color.COLOR_TEXT_PRIMARY,
    borderRadius: Utils.normalize(8),
    paddingHorizontal: Utils.normalize(16),
  },
  uploadInputContainer: {
    flexDirection: 'row',
    backgroundColor: Config.AppStyles.color.COLOR_INPUT_BG,
    borderRadius: Utils.normalize(8),
  },
  placeholderText: {
    color: Config.AppStyles.color.COLOR_INPUT_HINT,
  },
  uploadButton: {
    alignSelf: 'center',
    color: Config.AppStyles.color.COLOR_PRIMARY,
    fontSize: Utils.normalize(16),
    fontWeight: '700',
    fontFamily: Config.AppStyles.font.FONT_REGULAR,
    marginRight: Utils.normalize(16),
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    width: '80%',
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  modalOption: {
    alignItems: 'center',
    padding: 10,
    flex: 1,
  },
  modalIcon: {
    width: 50,
    height: 50,
    marginBottom: 10,
  },
  modalText: {
    fontSize: 16,
    color: Config.AppStyles.color.COLOR_BLACK,
    fontFamily: Config.AppStyles.font.FONT_REGULAR,
    textAlign: 'center',
  },
  uploadButtonIcon: {
    width: Utils.normalize(20),
    height: Utils.normalize(20),
    marginRight: Utils.normalize(16),
  },
  uploadButtonContainer: {
    alignSelf: 'center',
  },
  modalCloseButton: {
    position: 'absolute',
    top: 10,
    right: 10,
    zIndex: 1,
  },
  modalCloseButtonImage: {
    width: Utils.normalize(20),
    height: Utils.normalize(20),
  },
});
