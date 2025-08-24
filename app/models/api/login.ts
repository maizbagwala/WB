export interface LoginResponse {
  __v: number;
  _id: string;
  account_type: string[];
  activation_code: string;
  club: ClubResponse;
  country_code: string;
  created_at: string;
  customer_id: any;
  deleted_at: any;
  deleted_by: any;
  email: string;
  email_marketing: number;
  is_active: number;
  last_login: string;
  location: LocationResponse;
  name: string;
  notification: NotificationResponse;
  phone_number: string;
  plan_type: string;
  profile_completed: number;
  profile_pic: any;
  profile_pic_thumb: any;
  role: string;
  service_enable: number;
  sport: string[];
  sport_id: SportResponse;
  subscription_amount: any;
  subscription_end_date: any;
  subscription_start_date: any;
  terms: number;
  token: string;
  updated_at: string;
  user_type: string;
}
export interface ClubResponse {
  id: IdObj;
  company_name: string;
  tax_number: any;
  address: string;
  players: number;
  fees_per_player: number;
}

export interface IdObj {
  club: Club;
  _id: string;
  name: string;
}

export interface Club {
  company_name: string;
  tax_number: any;
  address: string;
  players: number;
  fees_per_player: number;
}

export interface NotificationResponse {
  email: number;
  sms: number;
}

export interface LocationResponse {
  _id: string;
  address: any;
  city: any;
  country: string;
  lat: any;
  long: any;
  state: any;
  zip: any;
}

export interface SportResponse {
  _id: string;
  name: string;
  image: string;
}
