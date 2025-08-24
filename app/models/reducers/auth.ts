import {ISport} from '~/models/mapper/login.ts';

export interface IAuthState {
  id: string | undefined;
  accountType: string[] | undefined;
  activationCode: string | undefined;
  club: IClub | undefined;
  countryCode: string | undefined;
  createdAt: string | undefined;
  customerId: any | undefined;
  deletedAt: any | undefined;
  deletedBy: any | undefined;
  email: string | undefined;
  emailMarketing: number | undefined;
  isActive: number | undefined;
  lastLogin: string | undefined;
  location: any | undefined;
  name: string | undefined;
  notification: INotification | undefined;
  phoneNumber: string | undefined;
  planType: string | undefined;
  profileCompleted: number | undefined;
  profilePic: any | undefined;
  profilePicThumb: any | undefined;
  role: string | undefined;
  serviceEnable: number | undefined;
  // sport: string[] | undefined;
  sport: ISport | undefined;
  subscriptionAmount: any | undefined;
  subscriptionEndDate: any | undefined;
  subscriptionStartDate: any | undefined;
  terms: number | undefined;
  token: string | undefined;
  updatedAt: string | undefined;
  isLoggedIn: boolean;
  faceIdEnabled: boolean;
  authenticationRequired: boolean;
  isSocialLogin: boolean;
  initRoute: string;
  fcm: string | undefined;
  userType: string | undefined;
}

export interface IClub {
  address: any;
  companyName: any;
  name: any;
  id: any;
  taxNumber: any;
  players: number;
  feesPerPlayer: number;
}

export interface INotification {
  email: number;
  sms: number;
}

export interface ILocation {
  address: any;
  state: any;
  city: any;
  zip: any;
  lat: any;
  long: any;
}
