import { mealRepository, MealFilters } from "../repositories/meal.repository";
import {
  CreateMealDto,
  UpdateMealDto,
  MealQueryParams,
  MealListResponse,
  MealDetailResponse,
  MealCreateResponse,
  MealMenuResponse,
} from "../types/meal.types";
import { MealType, MealStatus } from "../../generated/prisma/enums";
import { NotFoundException } from "../exceptions";
import { generateId, formatDateOnly, getDayName, mealTypeLabels, getSkipTake, getPaginationMeta } from "../utils";
import { PaginationMeta } from "../utils/response";

type MealMenuData = {
  id: number;
  mealId: string;
  name: string;
  quantity: number;
  type: string | null;
  description: string | null;
};

type MealData = {
  id: string;
  type: MealType;
  typeLabel: string;
  date: Date;
  dayName: string | null;
  week: number;
  totalPortions: number;
  distributionLocation: string | null;
  distributionStartTime: string | null;
  distributionEndTime: string | null;
  status: MealStatus;
  notes: string | null;
  createdAt: Date;
  updatedAt: Date;
  menus: MealMenuData[];
};

export class MealService {
  private toMenuResponse(menu: MealMenuData): MealMenuResponse {
    return {
      name: menu.name,
      quantity: menu.quantity,
      description: menu.description,
    };
  }

  private toListResponse(meal: MealData): MealListResponse {
    return {
      id: meal.id,
      type: meal.type,
      type_label: meal.typeLabel,
      date: formatDateOnly(meal.date),
      day_name: meal.dayName || getDayName(meal.date),
      week: meal.week,
      menu: meal.menus.map((m) => this.toMenuResponse(m)),
      total_portions: meal.totalPortions,
      distribution: {
        location: meal.distributionLocation,
        start_time: meal.distributionStartTime,
        end_time: meal.distributionEndTime,
      },
      status: meal.status,
      notes: meal.notes,
      created_at: meal.createdAt.toISOString(),
    };
  }

  private toDetailResponse(meal: MealData): MealDetailResponse {
    return {
      ...this.toListResponse(meal),
      updated_at: meal.updatedAt.toISOString(),
    };
  }

  async findAll(
    page: number,
    limit: number,
    params: MealQueryParams
  ): Promise<{ data: MealListResponse[]; pagination: PaginationMeta }> {
    const { skip, take } = getSkipTake(page, limit);

    const filters: MealFilters = {};

    if (params.type && params.type !== "all") {
      filters.type = params.type as MealType;
    }

    if (params.date) {
      filters.date = new Date(params.date);
    }

    if (params.week) {
      filters.week = parseInt(params.week, 10);
    }

    const [meals, total] = await Promise.all([
      mealRepository.findAll(skip, take, filters),
      mealRepository.count(filters),
    ]);

    return {
      data: meals.map((m) => this.toListResponse(m as unknown as MealData)),
      pagination: getPaginationMeta(page, limit, total),
    };
  }

  async findById(id: string): Promise<MealDetailResponse> {
    const meal = await mealRepository.findById(id);
    if (!meal) {
      throw new NotFoundException("Jadwal meal");
    }
    return this.toDetailResponse(meal as unknown as MealData);
  }

  async create(dto: CreateMealDto): Promise<MealCreateResponse> {
    const mealDate = new Date(dto.date);
    const mealType = dto.type as MealType;

    const meal = await mealRepository.create({
      id: generateId("meal"),
      type: mealType,
      typeLabel: mealTypeLabels[mealType] || dto.type,
      date: mealDate,
      dayName: getDayName(mealDate),
      week: dto.week,
      totalPortions: dto.total_portions,
      distributionLocation: dto.distribution?.location,
      distributionStartTime: dto.distribution?.start_time,
      distributionEndTime: dto.distribution?.end_time,
      status: (dto.status as MealStatus) || "scheduled",
      notes: dto.notes,
      menus: dto.menu.map((m) => ({
        name: m.name,
        quantity: m.quantity,
        description: m.description,
      })),
    });

    return {
      id: meal.id,
      type: meal.type,
      date: formatDateOnly(meal.date),
      status: meal.status,
      created_at: meal.createdAt.toISOString(),
    };
  }

  async update(id: string, dto: UpdateMealDto): Promise<MealDetailResponse> {
    const existing = await mealRepository.findById(id);
    if (!existing) {
      throw new NotFoundException("Jadwal meal");
    }

    const updateData: Record<string, unknown> = {};

    if (dto.type !== undefined) {
      updateData.type = dto.type;
      updateData.typeLabel = mealTypeLabels[dto.type] || dto.type;
    }
    if (dto.date !== undefined) {
      const mealDate = new Date(dto.date);
      updateData.date = mealDate;
      updateData.dayName = getDayName(mealDate);
    }
    if (dto.week !== undefined) updateData.week = dto.week;
    if (dto.total_portions !== undefined) updateData.totalPortions = dto.total_portions;
    if (dto.distribution) {
      updateData.distributionLocation = dto.distribution.location;
      updateData.distributionStartTime = dto.distribution.start_time;
      updateData.distributionEndTime = dto.distribution.end_time;
    }
    if (dto.status !== undefined) updateData.status = dto.status;
    if (dto.notes !== undefined) updateData.notes = dto.notes;

    const menus = dto.menu?.map((m) => ({
      name: m.name,
      quantity: m.quantity,
      description: m.description,
    }));

    const meal = await mealRepository.update(id, updateData, menus);
    return this.toDetailResponse(meal as unknown as MealData);
  }

  async delete(id: string): Promise<void> {
    const existing = await mealRepository.findById(id);
    if (!existing) {
      throw new NotFoundException("Jadwal meal");
    }
    await mealRepository.delete(id);
  }
}

export const mealService = new MealService();
