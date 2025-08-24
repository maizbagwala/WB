export interface TagsResponse {
  count: number;
  data: TagResponse[];
}

export interface TagResponse {
  _id: string;
  created_at: string;
  deleted_at: any;
  is_active: number;
  slug: string;
  tag: string;
  tag_of: string;
  updated_at: string;
  user_id: string;
}
