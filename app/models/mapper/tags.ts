import {TagResponse, TagsResponse} from '~/models/api/tags.ts';

export interface ITags {
  count: number;
  data: ITag[];
}

export interface ITag {
  id: string;
  createdAt: string;
  deletedAt: any;
  isActive: number;
  slug: string;
  tag: string;
  tagOf: string;
  updatedAt: string;
  userId: string;
}

export const transformTags = (data: TagsResponse): ITags => {
  return {count: data.count, data: data.data.map(t => transformTag(t))};
};

const transformTag = (data: TagResponse): ITag => {
  return {
    createdAt: data.created_at,
    deletedAt: data.deleted_at,
    id: data._id,
    isActive: data.is_active,
    slug: data.slug,
    tag: data.tag,
    tagOf: data.tag_of,
    updatedAt: data.updated_at,
    userId: data.user_id,
  };
};
