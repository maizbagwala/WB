import {Sport, SportsResponse} from '~/models/api/sports.ts';

export interface ISports {
  count: number;
  data: ISport[];
}

export interface ISport {
  id: string;
  createdAt: string;
  deletedAt: any;
  isActive: number;
  name: string;
  sportsId: string;
  updatedAt: string;
  image: string | undefined;
}

export const transformSports = (data: SportsResponse): ISports => {
  return {count: 0, data: data.data.map(s => transformSport(s))};
};

const transformSport = (data: Sport): ISport => {
  return {
    createdAt: data.created_at,
    deletedAt: data.deleted_at,
    id: data._id,
    isActive: data.is_active,
    name: data.name,
    sportsId: data.sports_id,
    updatedAt: data.updated_at,
    image: data.image,
  };
};
