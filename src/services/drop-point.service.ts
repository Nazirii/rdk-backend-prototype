import { dropPointRepository } from "../repositories/drop-point.repository";
import { UpdateDropPointDto, DropPointResponse } from "../types/drop-point.types";

type DropPointData = {
  id: number;
  name: string;
  address: string;
  latitude: number;
  longitude: number;
  googleMapsUrl: string | null;
};

export class DropPointService {
  toResponse(dp: DropPointData): DropPointResponse {
    return {
      name: dp.name,
      address: dp.address,
      maps: {
        latitude: dp.latitude,
        longitude: dp.longitude,
        google_maps_url: dp.googleMapsUrl || `https://maps.google.com/?q=${dp.latitude},${dp.longitude}`,
      },
    };
  }

  async findFirst(): Promise<DropPointResponse | null> {
    const dp = await dropPointRepository.findFirst();
    return dp ? this.toResponse(dp) : null;
  }

  async upsert(dto: UpdateDropPointDto): Promise<DropPointResponse> {
    const dp = await dropPointRepository.upsert(dto);
    return this.toResponse(dp);
  }
}

export const dropPointService = new DropPointService();
