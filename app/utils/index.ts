import isTablet from '~/utils/isTablet.ts';
import normalize from '~/utils/normalize.ts';
import {isAllFieldValid, isPasswordStrong} from '~/utils/validator.ts';
import {objToQueryString} from '~/utils/functions.ts';
import checkPermission from '~/utils/checkPermissionResult.ts';
import isIPad from '~/utils/isIpad.ts';

const Utils = {
  isIPad,
  isTablet,
  normalize,
  isAllFieldValid,
  objToQueryString,
  checkPermission,
  isPasswordStrong,
};

export default Utils;
