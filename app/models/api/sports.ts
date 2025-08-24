export interface SportsResponse {
  count: number;
  data: Sport[];
}

export interface Sport {
  _id: string;
  created_at: string;
  deleted_at: any;
  is_active: number;
  name: string;
  sports_id: string;
  updated_at: string;
  image: string | undefined;
}
