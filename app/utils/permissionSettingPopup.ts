import {Images} from '~/config/images.ts';
import AppAlertDialog from '~/components/AppAlertDialog';
import {openSettings} from 'react-native-permissions';

export const showPermissionSettingPopup = (
  title: string,
  description: string,
  confirmTitle: string,
  cancelTitle: string,
) => {
  AppAlertDialog.showMessage(
    title,
    description,
    Images.icons.ic_warning,
    confirmTitle,
    () => {
      openSettings().catch(() => console.warn('cannot open settings'));
    },
    cancelTitle,
    () => {},
    false,
    true,
  );
};
