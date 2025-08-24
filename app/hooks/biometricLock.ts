import FingerprintScanner from 'react-native-fingerprint-scanner';
import AppAlertDialog from '~/components/AppAlertDialog';
import Config from '~/config';
import {useTranslation} from 'react-i18next';
import {useDispatch} from 'react-redux';
import {Platform} from 'react-native';
import RNExitApp from 'react-native-exit-app';

export const useBiometricLock = () => {
  const {t} = useTranslation();
  const dispatch = useDispatch();

  const authenticateLogin = async (callback: Function) => {
    await FingerprintScanner.authenticate({
      description: 'Scan your fingerprint on the device scanner to continue',
      fallbackEnabled: true,
    })
      .then(() => {
        console.log('authenticated successfully.');
        dispatch({
          type: Config.ActionType.FACE_ID_STATUS_UPDATE,
          payload: true,
        });
        callback();
      })
      .catch(error => {
        console.log(error);
        if (error.name === 'UserCancel') {
          if (Platform.OS === 'android') {
            RNExitApp.exitApp();
          }
        } else if (Platform.OS === 'android' && error.name === 'UserFallback') {
          // RNExitApp.exitApp();
        } else if (Platform.OS === 'ios' && error.name === 'UserFallback') {
          // RNExitApp.exitApp();
        } else {
          AppAlertDialog.showMessage(
            t('ALERT'),
            error.message + '\n\n Enable from device settings',
            Config.Images.icons.ic_warning,
            t('OK'),
            () => {},
            null,
            null,
            true,
            true,
          );
        }

        console.log('Authentication error is => ', error);
      });
    console.log('authenticated successfully2.');
  };

  const checkDeviceBiometricStatus = async () => {
    // FingerprintScannerNotEnrolled
    return await FingerprintScanner.isSensorAvailable();
  };

  return {authenticateLogin, checkDeviceBiometricStatus};
};
