import { prisma } from "../config/database";
import { MealType, MealStatus } from "../../generated/prisma/enums";

export interface MealFilters {
  type?: MealType;
  date?: Date;
  week?: number;
}

export class MealRepository {
  async findAll(skip: number = 0, take: number = 10, filters: MealFilters = {}) {
    const where: Record<string, unknown> = {};

    if (filters.type) {
      where.type = filters.type;
    }

    if (filters.date) {
      where.date = filters.date;
    }

    if (filters.week) {
      where.week = filters.week;
    }

    return prisma.meal.findMany({
      where,
      skip,
      take,
      include: { menus: true },
      orderBy: { date: "asc" },
    });
  }

  async count(filters: MealFilters = {}) {
    const where: Record<string, unknown> = {};

    if (filters.type) {
      where.type = filters.type;
    }

    if (filters.date) {
      where.date = filters.date;
    }

    if (filters.week) {
      where.week = filters.week;
    }

    return prisma.meal.count({ where });
  }

  async findById(id: string) {
    return prisma.meal.findUnique({
      where: { id },
      include: { menus: true },
    });
  }

  async create(data: {
    id: string;
    type: MealType;
    typeLabel: string;
    date: Date;
    dayName: string;
    week: number;
    totalPortions: number;
    distributionLocation?: string;
    distributionStartTime?: string;
    distributionEndTime?: string;
    status: MealStatus;
    notes?: string;
    menus: Array<{ name: string; quantity: number; description?: string }>;
  }) {
    const { menus, ...mealData } = data;
    return prisma.meal.create({
      data: {
        ...mealData,
        menus: {
          create: menus,
        },
      } as any,
      include: { menus: true },
    });
  }

  async update(
    id: string,
    data: Record<string, unknown>,
    menus?: Array<{ name: string; quantity: number; description?: string }>
  ) {
    if (menus) {
      // Delete existing menus and recreate
      await prisma.mealMenu.deleteMany({ where: { mealId: id } });
      return prisma.meal.update({
        where: { id },
        data: {
          ...data,
          menus: { create: menus },
        } as any,
        include: { menus: true },
      });
    }

    return prisma.meal.update({
      where: { id },
      data: data as any,
      include: { menus: true },
    });
  }

  async delete(id: string) {
    return prisma.meal.delete({ where: { id } });
  }
}

export const mealRepository = new MealRepository();
