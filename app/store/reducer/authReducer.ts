import {createSlice} from '@reduxjs/toolkit';
import {IAuthState} from '~/models/reducers/auth.ts';
import Config from '~/config';

const initialState: IAuthState = {
  id: undefined,
  accountType: undefined,
  activationCode: undefined,
  club: undefined,
  countryCode: undefined,
  createdAt: undefined,
  customerId: undefined,
  deletedAt: undefined,
  deletedBy: undefined,
  email: undefined,
  emailMarketing: undefined,
  isActive: undefined,
  lastLogin: undefined,
  location: undefined,
  name: undefined,
  notification: undefined,
  phoneNumber: undefined,
  planType: undefined,
  profileCompleted: undefined,
  profilePic: undefined,
  profilePicThumb: undefined,
  role: undefined,
  serviceEnable: undefined,
  sport: undefined,
  subscriptionAmount: undefined,
  subscriptionEndDate: undefined,
  subscriptionStartDate: undefined,
  terms: undefined,
  token: undefined,
  updatedAt: undefined,
  isLoggedIn: false,
  faceIdEnabled: false,
  authenticationRequired: true,
  isSocialLogin: false,
  initRoute: Config.Routes.Signup,
  fcm: '',
  userType: undefined,
};

export const AuthSlice = createSlice({
  initialState: initialState,
  name: Config.Slices.AUTH,
  reducers: {
    login: function (state, action: {payload: IAuthState; type: any}) {
      state.id = action.payload.id;
      state.accountType = action.payload.accountType;
      state.activationCode = action.payload.activationCode;
      state.club = action.payload.club;
      state.countryCode = action.payload.countryCode;
      state.createdAt = action.payload.createdAt;
      state.customerId = action.payload.customerId;
      state.deletedAt = action.payload.deletedAt;
      state.deletedBy = action.payload.deletedBy;
      state.email = action.payload.email;
      state.emailMarketing = action.payload.emailMarketing;
      state.isActive = action.payload.isActive;
      state.lastLogin = action.payload.lastLogin;
      state.location = action.payload.location;
      state.name = action.payload.name;
      state.notification = action.payload.notification;
      state.phoneNumber = action.payload.phoneNumber;
      state.planType = action.payload.planType;
      state.profileCompleted = action.payload.profileCompleted;
      state.profilePic = action.payload.profilePic;
      state.profilePicThumb = action.payload.profilePicThumb;
      state.role = action.payload.role;
      state.serviceEnable = action.payload.serviceEnable;
      state.sport = action.payload.sport;
      state.subscriptionAmount = action.payload.subscriptionAmount;
      state.subscriptionEndDate = action.payload.subscriptionEndDate;
      state.subscriptionStartDate = action.payload.subscriptionStartDate;
      state.terms = action.payload.terms;
      state.token = action.payload.token ?? state.token;
      state.updatedAt = action.payload.updatedAt;
      state.userType = action.payload.userType;
      state.isLoggedIn = true;
    },
    logout: function (state, _: {}) {
      state.id = undefined;
      state.accountType = undefined;
      state.activationCode = undefined;
      state.club = undefined;
      state.countryCode = undefined;
      state.createdAt = undefined;
      state.customerId = undefined;
      state.deletedAt = undefined;
      state.deletedBy = undefined;
      state.email = undefined;
      state.emailMarketing = undefined;
      state.isActive = undefined;
      state.lastLogin = undefined;
      state.location = undefined;
      state.name = undefined;
      state.notification = undefined;
      state.phoneNumber = undefined;
      state.planType = undefined;
      state.profileCompleted = undefined;
      state.profilePic = undefined;
      state.profilePicThumb = undefined;
      state.role = undefined;
      state.serviceEnable = undefined;
      state.sport = undefined;
      state.subscriptionAmount = undefined;
      state.subscriptionEndDate = undefined;
      state.subscriptionStartDate = undefined;
      state.terms = undefined;
      state.token = undefined;
      state.updatedAt = undefined;
      state.userType = undefined;
      state.isLoggedIn = false;
      state.faceIdEnabled = false;
      state.isSocialLogin = false;
      state.initRoute = Config.Routes.Login;
    },
    faceIdStatusUpdate: function (
      state,
      action: {payload: boolean; type: any},
    ) {
      state.faceIdEnabled = action.payload;
    },
    token: function (state, action: {payload: string; type: any}) {
      state.token = action.payload;
    },
    biometricAuthStatus: function (
      state,
      action: {payload: boolean; type: any},
    ) {
      state.authenticationRequired = action.payload;
    },
    loginStatusUpdate: function (state, action: {payload: boolean; type: any}) {
      state.isLoggedIn = action.payload;
    },
    isSocialStatusUpdate: function (
      state,
      action: {payload: boolean; type: any},
    ) {
      state.isSocialLogin = action.payload;
    },
    updateFcm: function (state, action: {payload: string; type: any}) {
      state.fcm = action.payload;
    },
  },
});

export const selectIsLoggedIn = (state: any) => state.AUTH.isLoggedIn;
export const selectUserData = (state: any) => state.AUTH;
export const selectUserName = (state: any) => state.AUTH.name;
export const selectUserEmail = (state: any) => state.AUTH.email;
export const selectUserActivationCode = (state: any) =>
  state.AUTH.activationCode;
export const selectUserEmailMarketing = (state: any) =>
  state.AUTH.emailMarketing;
export const selectUserSport = (state: any) => state.AUTH.sport;
export const selectUserType = (state: any) => state.AUTH.userType;
export const selectFaceIdStatus = (state: any) => state.AUTH.faceIdEnabled;
export const selectSocialLoginStatus = (state: any) => state.AUTH.isSocialLogin;
export const selectInitRoute = (state: any) => state.AUTH.initRoute;
export const selectFcm = (state: any) => state.AUTH.fcm;

export default AuthSlice.reducer;
