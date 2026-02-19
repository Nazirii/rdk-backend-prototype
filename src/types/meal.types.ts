import { QueryParams } from "./common.types";

export interface MealQueryParams extends QueryParams {
  type?: string;
  date?: string;
  week?: string;
}

export interface MealMenuItemDto {
  name: string;
  quantity: number;
  description?: string;
}

export interface CreateMealDto {
  type: string;
  date: string;
  week: number;
  menu: MealMenuItemDto[];
  total_portions: number;
  distribution: {
    location: string;
    start_time: string;
    end_time: string;
  };
  status?: string;
  notes?: string;
}

export interface UpdateMealDto {
  type?: string;
  date?: string;
  week?: number;
  menu?: MealMenuItemDto[];
  total_portions?: number;
  distribution?: {
    location: string;
    start_time: string;
    end_time: string;
  };
  status?: string;
  notes?: string;
}

export interface MealMenuResponse {
  name: string;
  quantity: number;
  description: string | null;
}

export interface MealListResponse {
  id: string;
  type: string;
  type_label: string;
  date: string;
  day_name: string;
  week: number;
  menu: MealMenuResponse[];
  total_portions: number;
  distribution: {
    location: string | null;
    start_time: string | null;
    end_time: string | null;
  };
  status: string;
  notes: string | null;
  created_at: string;
}

export interface MealDetailResponse extends MealListResponse {
  updated_at: string;
}

export interface MealCreateResponse {
  id: string;
  type: string;
  date: string;
  status: string;
  created_at: string;
}
