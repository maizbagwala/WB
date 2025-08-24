const IS_DEV = true;
const BASE_URL = IS_DEV ? 'http://localhost:3000/' : '';
const API_SLUG = IS_DEV ? '/api' : '/api';
const IMAGE_SLUG = IS_DEV ? 'api/' : 'api/';
const ApiConfig = {
  AUTH_HEADER: IS_DEV
    ? ''
    : '',

  SCANDIT_KEY:
    '',
  BASE_API_URL: BASE_URL + API_SLUG,

  BASE_IMAGE_URL: BASE_URL + IMAGE_SLUG,


  LOGIN: '/auth/login',
  SOCIAL_LOGIN: '/auth/social',
  REGISTER: '/auth/register',
  PROFILE: '/auth/profile',
  FORGOT_PASSWORD: '/auth/forgot-password',
  CHANGE_PASSWORD: '/auth/change-password',
  DELETE_ACCOUNT: '/auth/remove-account',
  LOGOUT: '/auth/logout',
  PRODUCT_SEARCH_LIST: '/product/search-list',
  PRODUCT_LIST: '/product/list',
  PRODUCT_HISTORY_LIST: '/product/search-list',
  PRODUCT_SCAN: '/product/scan',
  SPORTS: '/sport/list',
  PRODUCT_NOT_FOUND: '/product/not-found',
  SEARCH_TAGS: '/search/tags',
  PHARMA_ASSIST: '/product/pharma-assistant',
  FCM: '/auth/profile/fcm',
  USER_TYPE: '/static-data/user-types',

  // SHOW_CONSOLE_LOGS: __DEV__,
  SHOW_CONSOLE_LOGS: false,
};

export default ApiConfig;
