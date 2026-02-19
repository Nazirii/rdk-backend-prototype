import { QueryParams } from "./common.types";

export interface EventQueryParams extends QueryParams {
  type?: string;
  week?: string;
  status?: string;
}

export interface CreateEventDto {
  title: string;
  type: string;
  speaker?: {
    name: string;
    role?: string;
    photo?: string;
  };
  schedule: {
    date: string;
    start_time: string;
    end_time: string;
  };
  location?: {
    name?: string;
    address?: string;
    map_url?: string;
  };
  poster?: string;
  description?: string;
  status?: string;
}

export interface UpdateEventDto {
  title?: string;
  type?: string;
  speaker?: {
    name: string;
    role?: string;
    photo?: string;
  };
  schedule?: {
    date: string;
    start_time: string;
    end_time: string;
  };
  location?: {
    name?: string;
    address?: string;
    map_url?: string;
  };
  poster?: string;
  description?: string;
  status?: string;
}

export interface EventListResponse {
  id: string;
  title: string;
  type: string;
  type_label: string;
  speaker: {
    name: string | null;
    role: string | null;
    photo: string | null;
  };
  schedule: {
    date: string;
    day_name: string;
    start_time: string;
    end_time: string;
  };
  location: {
    name: string | null;
    address: string | null;
    map_url: string | null;
  };
  poster: string | null;
  description: string | null;
  status: string;
  created_at: string;
}

export interface EventDetailResponse extends EventListResponse {
  updated_at: string;
}

export interface EventCreateResponse {
  id: string;
  title: string;
  type: string;
  status: string;
  created_at: string;
}
