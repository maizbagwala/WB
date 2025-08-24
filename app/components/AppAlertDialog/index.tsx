import React from 'react';
import {Dimensions, StyleSheet, Text, View} from 'react-native';

//ThirdParty
import Modal from 'react-native-modal';
import FastImage from 'react-native-fast-image';

//App modules
import AppAlertDialogManager from '~/components/AppAlertDialog/AppAlertDialogManager.ts';
import Utils from '~/utils';
import Config from '~/config';
import MyButton from '~/components/MyButton.tsx';
import AppStyles from '~/config/styles.ts';

type AppAlertDialogState = {
  isModalVisible: boolean;
  title: string;
  description: string;
  image?: object | null;
  headerImage?: object | null;
  confirmButtonText: string | null;
  cancelButtonText: string | null;
  isError: boolean;
  destructAction: boolean;
  preventDismiss: boolean;
};

class AppAlertDialog extends React.PureComponent<{}, AppAlertDialogState> {
  state: AppAlertDialogState = {
    isModalVisible: false,
    title: '',
    description: '',
    image: null,
    headerImage: null,
    confirmButtonText: '',
    cancelButtonText: '',
    isError: false,
    destructAction: false,
    preventDismiss: false,
  };

  onConfirm?: (() => void) | null;
  onCancel?: (() => void) | null;

  componentDidMount() {
    AppAlertDialogManager.register(this);
  }

  componentWillUnmount() {
    AppAlertDialogManager.unregister(this);
  }

  toggleModal = () => {
    this.setState(prevState => ({isModalVisible: !prevState.isModalVisible}));
  };

  hideDialog = () => {
    this.setState({isModalVisible: false});
  };

  isVisible = () => {
    console.log('called isVisible', this.state.isModalVisible);
    return this.state.isModalVisible;
  };

  showMessage(
    title: string,
    description: string,
    image: object,
    confirmButtonText: string | null,
    onConfirm: (() => void) | null,
    cancelButtonText: string | null,
    onCancel: (() => void) | null,
    isError: boolean,
    destructAction: boolean,
    preventDismiss: boolean,
  ) {
    this.setState(prevState => ({
      ...prevState,
      isModalVisible: true,
      title,
      description,
      image,
      confirmButtonText,
      cancelButtonText,
      isError,
      destructAction,
      preventDismiss,
    }));
    this.onConfirm = onConfirm;
    this.onCancel = onCancel;
  }

  onConfirmAction = () => {
    const {preventDismiss} = this.state;

    if (!preventDismiss) {
      this.setState({isModalVisible: false});
    }

    if (this.onConfirm) {
      setTimeout(this.onConfirm, 400);
    }
    console.log('confirm', this.state.isModalVisible);
  };

  onCancelAction = () => {
    const {preventDismiss} = this.state;
    if (!preventDismiss) {
      this.setState({isModalVisible: false});
    }
    if (this.onCancel) {
      this.onCancel();
    }
  };

  render() {
    const extraIconStyle = this.state.destructAction
      ? {
          width: Utils.normalize(60),
          height: Utils.normalize(60),
        }
      : {};
    return (
      <Modal
        statusBarTranslucent={true}
        hardwareAccelerated={true}
        isVisible={this.state.isModalVisible}
        onSwipeComplete={this.toggleModal}
        deviceHeight={Dimensions.get('screen').height as any}
        onBackButtonPress={this.toggleModal}>
        <View
          style={[
            styles.modalContainer,
            Utils.isTablet() && {width: '50%', alignSelf: 'center'},
          ]}>
          <Text
            style={{
              ...styles.titleText,
              backgroundColor: this.state.destructAction
                ? Config.AppStyles.color.COLOR_DIALOG_RED
                : Config.AppStyles.color.COLOR_SECONDARY,
            }}>
            {this.state.title}
          </Text>

          {!!this.state.image && (
            <View style={styles.iconContainer}>
              <FastImage
                style={{...styles.icon, ...extraIconStyle}}
                source={this.state.image}
                resizeMode={FastImage.resizeMode.contain}
              />
            </View>
          )}

          <View style={styles.descriptionTextDialogContainer}>
            <Text style={styles.descriptionText}>{this.state.description}</Text>
          </View>

          <View style={styles.bottomBtnContainer}>
            {!!this.state.cancelButtonText && (
              <MyButton
                text={this.state.cancelButtonText}
                style={{
                  ...styles.cancelButton,
                  backgroundColor: this.state.destructAction
                    ? Config.AppStyles.color.COLOR_WHITE
                    : Config.AppStyles.color.COLOR_WHITE,
                }}
                textStyle={{color: AppStyles.color.COLOR_TEXT_BUTTON}}
                onClick={this.onCancelAction}
              />
            )}
            <MyButton
              text={this.state.confirmButtonText}
              style={{
                ...styles.primaryButton,
                backgroundColor: this.state.destructAction
                  ? Config.AppStyles.color.COLOR_DIALOG_RED
                  : Config.AppStyles.color.COLOR_SECONDARY,
              }}
              onClick={this.onConfirmAction}
            />
          </View>
        </View>
      </Modal>
    );
  }
}

const styles = StyleSheet.create({
  modalContainer: {
    backgroundColor: Config.AppStyles.color.COLOR_WHITE,
    borderRadius: Utils.normalize(8, 'height'),
    overflow: 'hidden',
    marginHorizontal: 10,
  },
  descriptionTextDialogContainer: {
    marginTop: Utils.normalize(20, 'height'),
    marginBottom: Utils.normalize(25, 'height'),
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: Utils.normalize(20, 'height'),
  },
  centerImg: {
    height: Utils.normalize(40),
    alignSelf: 'center',
    width: '100%',
  },
  descriptionText: {
    fontFamily: Config.AppStyles.font.FONT_REGULAR,
    color: Config.AppStyles.color.COLOR_TEXT_PRIMARY,
    fontSize: Utils.normalize(20),
    textAlign: 'center',
    marginVertical: Utils.normalize(0, 'height'),
    lineHeight: Utils.normalize(24, 'height'),
  },
  confirmButtonSingle: {
    backgroundColor: Config.AppStyles.color.COLOR_PRIMARY,
    borderRadius: Utils.normalize(4),
  },
  titleText: {
    backgroundColor: Config.AppStyles.color.COLOR_SECONDARY,
    fontFamily: Config.AppStyles.font.FONT_BOLD,
    color: Config.AppStyles.color.COLOR_WHITE,
    fontSize: Utils.normalize(24),
    textAlign: 'center',
    lineHeight: Utils.normalize(24, 'height'),
    fontWeight: '600',
    paddingVertical: 12,
  },
  line: {
    backgroundColor: Config.AppStyles.color.COLOR_INPUT_BORDER,
    height: 1,
    marginBottom: Utils.normalize(20),
  },
  buttonContainer: {
    flexDirection: 'row',
    marginBottom: Utils.normalize(16),
    alignItems: 'center',
  },
  confirmButton: {
    backgroundColor: Config.AppStyles.color.COLOR_DIALOG_RED,
    borderRadius: Utils.normalize(4),
    marginHorizontal: Utils.normalize(10),
    flex: 1,
  },
  bottomBtnContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 12,
    paddingHorizontal: 12,
  },
  cancelButton: {
    flex: 1,
    paddingVertical: Utils.normalize(4),
    paddingHorizontal: Utils.normalize(17),
    backgroundColor: Config.AppStyles.color.COLOR_DIALOG_RED,
    marginHorizontal: Utils.normalize(8),
    borderRadius: Utils.normalize(8),
    borderWidth: 1,
    borderColor: Config.AppStyles.color.COLOR_TEXT_BUTTON,
  },
  primaryButton: {
    flex: 1,
    paddingVertical: Utils.normalize(5),
    paddingHorizontal: Utils.normalize(17),
    backgroundColor: Config.AppStyles.color.COLOR_PRIMARY,
    marginHorizontal: Utils.normalize(8),
  },
  icon: {
    width: Utils.normalize(22),
    height: Utils.normalize(22),
  },
  iconContainer: {
    marginTop: Utils.normalize(24, 'height'),
    alignItems: 'center',
    justifyContent: 'center',
  },
});

const showMessage = (
  title: string,
  description: string,
  image: object | null = null,
  confirmButtonText: string | null = null,
  onConfirm: (() => void) | null = null,
  cancelButtonText: string | null = null,
  onCancel: (() => void) | null = null,
  isError: boolean = false,
  destructAction: boolean = false,
  preventDismiss: boolean = false,
) => {
  const ref = AppAlertDialogManager.getDefault();
  if (ref) {
    ref.showMessage(
      title,
      description,
      image,
      confirmButtonText,
      onConfirm,
      cancelButtonText,
      onCancel,
      isError,
      destructAction,
      preventDismiss,
    );
  }
};

const showSuccessMessage = (
  title: string,
  description: string,
  onConfirm: (() => void) | null = null,
) => {
  const ref = AppAlertDialogManager.getDefault();
  if (ref) {
    ref.showMessage(
      title,
      description,
      Config.Images.icons.ic_ok,
      'OK',
      onConfirm,
      null,
      null,
      false,
      false,
      false,
    );
  }
};

const showErrorMessage = (
  title: string,
  description: string,
  onConfirm: (() => void) | null = null,
) => {
  const ref = AppAlertDialogManager.getDefault();
  if (ref) {
    ref.showMessage(
      title,
      description,
      Config.Images.icons.ic_error,
      'OK',
      onConfirm,
      null,
      null,
      false,
      true,
      false,
    );
  }
};

const showWarningMessage = (
  title: string,
  description: string,
  onConfirm: (() => void) | null = null,
) => {
  const ref = AppAlertDialogManager.getDefault();
  if (ref) {
    ref.showMessage(
      title,
      description,
      Config.Images.icons.ic_warning,
      'OK',
      onConfirm,
      null,
      null,
      false,
      false,
      false,
    );
  }
};

const hideDialog = () => {
  const ref = AppAlertDialogManager.getDefault();
  if (ref) {
    ref.hideDialog();
  }
};

const isVisible = () => {
  const ref = AppAlertDialogManager.getDefault();
  if (ref) {
    ref.isVisible();
  }
};

export default Object.assign(AppAlertDialog, {
  showMessage,
  showSuccessMessage,
  showWarningMessage,
  showErrorMessage,
  hideDialog,
  isVisible,
});
