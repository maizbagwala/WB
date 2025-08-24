import {
  ClubResponse,
  LocationResponse,
  LoginResponse,
  NotificationResponse,
  SportResponse,
} from '~/models/api/login.ts';

export interface ILogin {
  id: string;
  accountType: string[];
  activationCode: string;
  club: IClub | undefined;
  countryCode: string;
  createdAt: string;
  customerId: any;
  deletedAt: any;
  deletedBy: any;
  email: string;
  emailMarketing: number;
  isActive: number;
  lastLogin: string;
  location: ILocation | undefined;
  name: string;
  notification: INotification | undefined;
  phoneNumber: string;
  planType: string;
  profileCompleted: number;
  profilePic: any;
  profilePicThumb: any;
  role: string;
  serviceEnable: number;
  sport: ISport;
  subscriptionAmount: any;
  subscriptionEndDate: any;
  subscriptionStartDate: any;
  terms: number;
  token: string;
  updatedAt: string;
  userType: string;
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
export interface ISport {
  id: string;
  name: string;
  image: string;
}
export interface INotification {
  email: number;
  sms: number;
}

export interface ILocation {
  id: string;
  address: any;
  city: any;
  country: string;
  lat: any;
  long: any;
  state: any;
  zip: any;
}

export const transformLogin = (data: LoginResponse): ILogin => {
  return {
    accountType: data.account_type,
    activationCode: data.activation_code,
    club: data.club ? transformClub(data.club) : undefined,
    countryCode: data.country_code,
    createdAt: data.created_at,
    customerId: data.customer_id,
    deletedAt: data.deleted_at,
    deletedBy: data.deleted_by,
    email: data.email,
    emailMarketing: data.email_marketing,
    id: data._id,
    isActive: data.is_active,
    lastLogin: data.last_login,
    location: transformLocation(data.location),
    name: data.name,
    notification: transformNotification(data.notification),
    phoneNumber: data.phone_number,
    planType: data.plan_type,
    profileCompleted: data.profile_completed,
    profilePic: data.profile_pic,
    profilePicThumb: data.profile_pic_thumb,
    role: data.role,
    serviceEnable: data.service_enable,
    sport: transformSport(data.sport_id),
    subscriptionAmount: data.subscription_amount,
    subscriptionEndDate: data.subscription_end_date,
    subscriptionStartDate: data.subscription_start_date,
    terms: data.terms,
    token: data.token,
    updatedAt: data.updated_at,
    userType: data.user_type,
  };
};

const transformClub = (data: ClubResponse): IClub => {
  return {
    feesPerPlayer: data?.id?.club?.fees_per_player,
    players: data?.id?.club?.players,
    address: data?.id?.club?.address,
    companyName: data?.id?.club?.company_name,
    id: data?.id?._id,
    taxNumber: data?.id?.club?.tax_number,
    name: data?.id?.name,
  };
};
const transformSport = (data: SportResponse): ISport => {
  return {
    id: data?._id,
    image: data?.image,
    name: data?.name,
  };
};
const transformNotification = (data: NotificationResponse): INotification => {
  return {email: data?.email, sms: data?.sms};
};

const transformLocation = (data: LocationResponse): ILocation => {
  return {
    address: data?.address ?? '',
    city: data?.city ?? '',
    country: data?.country ?? '',
    id: data?._id ?? '',
    lat: data?.lat ?? '',
    long: data?.long ?? '',
    state: data?.state ?? '',
    zip: data?.zip ?? '',
  };
};
