export interface CollectionsApiResponse {
  data: Collection[];
}
export interface Collection {
  collection_id: string;
  name: string;
  description: string;
  image_url: string;
  created_at: string;
}
