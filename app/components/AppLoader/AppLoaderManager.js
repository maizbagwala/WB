/**
 * Non-public global class to handle the "default" FlashMessage instance to global use
 */
class AppLoaderManager {
  _defaultFlashMessage = null;

  register(_ref) {
    if (!this._defaultFlashMessage) {
      this._defaultFlashMessage = _ref;
    }
  }

  unregister(_ref) {
    if (this._defaultFlashMessage) {
      this._defaultFlashMessage = null;
    }
  }

  getDefault() {
    return this._defaultFlashMessage;
  }
}

export default new AppLoaderManager();
