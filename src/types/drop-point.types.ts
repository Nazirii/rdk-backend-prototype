export interface UpdateDropPointDto {
  name: string;
  address: string;
  latitude: number;
  longitude: number;
}

export interface DropPointResponse {
  name: string;
  address: string;
  maps: {
    latitude: number;
    longitude: number;
    google_maps_url: string;
  };
}
