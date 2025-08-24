import SimpleReactValidator from 'simple-react-validator';
import Toast from 'react-native-toast-message';

export const isAllFieldValid = (validator: SimpleReactValidator): boolean => {
  if (!validator.allValid()) {
    let errorMessages = validator.getErrorMessages();
    for (let key in errorMessages) {
      if (errorMessages.hasOwnProperty(key) && !!errorMessages[key]) {
        Toast.show({
          type: 'error',
          text1: errorMessages[key],
          visibilityTime: 10000,
        });
        return false;
      }
    }
    return false;
  }
  return true;
};

export const isPasswordStrong = (password: string): boolean => {
  const reg = new RegExp(
    '^(?=.*[!@#$%^&*=+])(?=.*\\d)(?=.*[a-z])(?=.*[A-Z]).{8,}$',
  );
  if (!reg.test(password)) {
    Toast.show({
      type: 'error',
      text1:
        'Password must contain at least 8 characters, one special character (!@#$%^&*=+) , 0 - 9, A - Z, a - z',
      visibilityTime: 5000,
    });
    return false;
  }
  return true;
};
