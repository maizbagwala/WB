/**
 * Non-public global class to handle the "default" FlashMessage instance to global use
 */
interface IAppAlertDialog {
  showMessage(
    title: string,
    description: string,
    image: object | null,
    confirmButtonText: string | null,
    onConfirm: (() => void) | null,
    cancelButtonText: string | null,
    onCancel: (() => void) | null,
    isError: boolean | null,
    destructAction: boolean | null,
    preventDismiss: boolean,
  ): void;

  hideDialog(): void;

  isVisible(): boolean;
}

class AppAlertDialogManager {
  _defaultFlashMessage: IAppAlertDialog | null = null;

  register(_ref: IAppAlertDialog) {
    if (!this._defaultFlashMessage) {
      this._defaultFlashMessage = _ref;
    }
  }

  unregister(_ref: IAppAlertDialog) {
    if (this._defaultFlashMessage) {
      this._defaultFlashMessage = null;
    }
  }

  getDefault() {
    return this._defaultFlashMessage;
  }
}

export default new AppAlertDialogManager();
