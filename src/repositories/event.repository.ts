import { prisma } from "../config/database";
import { EventType, EventStatus } from "../../generated/prisma/enums";

export interface EventFilters {
  type?: EventType;
  week?: number;
  status?: EventStatus;
  search?: string;
}

export class EventRepository {
  async findAll(skip: number = 0, take: number = 10, filters: EventFilters = {}) {
    const where: Record<string, unknown> = {};

    if (filters.type) {
      where.type = filters.type;
    }

    if (filters.status) {
      where.status = filters.status;
    }

    if (filters.search) {
      where.OR = [
        { title: { contains: filters.search, mode: "insensitive" } },
        { speakerName: { contains: filters.search, mode: "insensitive" } },
      ];
    }

    return prisma.event.findMany({ where, skip, take, orderBy: { scheduleDate: "asc" } });
  }

  async count(filters: EventFilters = {}) {
    const where: Record<string, unknown> = {};

    if (filters.type) {
      where.type = filters.type;
    }

    if (filters.status) {
      where.status = filters.status;
    }

    if (filters.search) {
      where.OR = [
        { title: { contains: filters.search, mode: "insensitive" } },
        { speakerName: { contains: filters.search, mode: "insensitive" } },
      ];
    }

    return prisma.event.count({ where });
  }

  async findById(id: string) {
    return prisma.event.findUnique({ where: { id } });
  }

  async create(data: {
    id: string;
    title: string;
    type: EventType;
    typeLabel: string;
    speakerName?: string;
    speakerRole?: string;
    speakerPhoto?: string;
    scheduleDate: Date;
    scheduleDayName: string;
    scheduleStartTime: string;
    scheduleEndTime: string;
    locationName?: string;
    locationAddress?: string;
    locationMapUrl?: string;
    poster?: string;
    description?: string;
    status: EventStatus;
  }) {
    return prisma.event.create({ data: data as any });
  }

  async update(id: string, data: Record<string, unknown>) {
    return prisma.event.update({ where: { id }, data: data as any });
  }

  async delete(id: string) {
    return prisma.event.delete({ where: { id } });
  }
}

export const eventRepository = new EventRepository();
