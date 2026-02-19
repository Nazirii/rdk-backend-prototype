import { eventRepository, EventFilters } from "../repositories/event.repository";
import {
  CreateEventDto,
  UpdateEventDto,
  EventQueryParams,
  EventListResponse,
  EventDetailResponse,
  EventCreateResponse,
} from "../types/event.types";
import { EventType, EventStatus } from "../../generated/prisma/enums";
import { NotFoundException } from "../exceptions";
import { generateId, formatDateOnly, getDayName, eventTypeLabels, getSkipTake, getPaginationMeta } from "../utils";
import { PaginationMeta } from "../utils/response";

type EventData = {
  id: string;
  title: string;
  type: EventType;
  typeLabel: string;
  speakerName: string | null;
  speakerRole: string | null;
  speakerPhoto: string | null;
  scheduleDate: Date;
  scheduleDayName: string | null;
  scheduleStartTime: string;
  scheduleEndTime: string;
  locationName: string | null;
  locationAddress: string | null;
  locationMapUrl: string | null;
  poster: string | null;
  description: string | null;
  status: EventStatus;
  createdAt: Date;
  updatedAt: Date;
};

export class EventService {
  private toListResponse(event: EventData): EventListResponse {
    return {
      id: event.id,
      title: event.title,
      type: event.type,
      type_label: event.typeLabel,
      speaker: {
        name: event.speakerName,
        role: event.speakerRole,
        photo: event.speakerPhoto,
      },
      schedule: {
        date: formatDateOnly(event.scheduleDate),
        day_name: event.scheduleDayName || getDayName(event.scheduleDate),
        start_time: event.scheduleStartTime,
        end_time: event.scheduleEndTime,
      },
      location: {
        name: event.locationName,
        address: event.locationAddress,
        map_url: event.locationMapUrl,
      },
      poster: event.poster,
      description: event.description,
      status: event.status,
      created_at: event.createdAt.toISOString(),
    };
  }

  private toDetailResponse(event: EventData): EventDetailResponse {
    return {
      ...this.toListResponse(event),
      updated_at: event.updatedAt.toISOString(),
    };
  }

  async findAll(
    page: number,
    limit: number,
    params: EventQueryParams
  ): Promise<{ data: EventListResponse[]; pagination: PaginationMeta }> {
    const { skip, take } = getSkipTake(page, limit);

    const filters: EventFilters = {
      search: params.search,
    };

    if (params.type && params.type !== "all") {
      filters.type = params.type as EventType;
    }

    if (params.status && params.status !== "all") {
      filters.status = params.status as EventStatus;
    }

    const [events, total] = await Promise.all([
      eventRepository.findAll(skip, take, filters),
      eventRepository.count(filters),
    ]);

    return {
      data: events.map((e) => this.toListResponse(e)),
      pagination: getPaginationMeta(page, limit, total),
    };
  }

  async findById(id: string): Promise<EventDetailResponse> {
    const event = await eventRepository.findById(id);
    if (!event) {
      throw new NotFoundException("Event");
    }
    return this.toDetailResponse(event);
  }

  async create(dto: CreateEventDto): Promise<EventCreateResponse> {
    const scheduleDate = new Date(dto.schedule.date);
    const eventType = dto.type as EventType;

    const event = await eventRepository.create({
      id: generateId("evt"),
      title: dto.title,
      type: eventType,
      typeLabel: eventTypeLabels[eventType] || dto.type,
      speakerName: dto.speaker?.name,
      speakerRole: dto.speaker?.role,
      speakerPhoto: dto.speaker?.photo,
      scheduleDate,
      scheduleDayName: getDayName(scheduleDate),
      scheduleStartTime: dto.schedule.start_time,
      scheduleEndTime: dto.schedule.end_time,
      locationName: dto.location?.name,
      locationAddress: dto.location?.address,
      locationMapUrl: dto.location?.map_url,
      poster: dto.poster,
      description: dto.description,
      status: (dto.status as EventStatus) || "upcoming",
    });

    return {
      id: event.id,
      title: event.title,
      type: event.type,
      status: event.status,
      created_at: event.createdAt.toISOString(),
    };
  }

  async update(id: string, dto: UpdateEventDto): Promise<EventDetailResponse> {
    const existing = await eventRepository.findById(id);
    if (!existing) {
      throw new NotFoundException("Event");
    }

    const updateData: Record<string, unknown> = {};

    if (dto.title !== undefined) updateData.title = dto.title;
    if (dto.type !== undefined) {
      updateData.type = dto.type;
      updateData.typeLabel = eventTypeLabels[dto.type] || dto.type;
    }
    if (dto.speaker) {
      updateData.speakerName = dto.speaker.name;
      if (dto.speaker.role !== undefined) updateData.speakerRole = dto.speaker.role;
      if (dto.speaker.photo !== undefined) updateData.speakerPhoto = dto.speaker.photo;
    }
    if (dto.schedule) {
      const scheduleDate = new Date(dto.schedule.date);
      updateData.scheduleDate = scheduleDate;
      updateData.scheduleDayName = getDayName(scheduleDate);
      updateData.scheduleStartTime = dto.schedule.start_time;
      updateData.scheduleEndTime = dto.schedule.end_time;
    }
    if (dto.location) {
      if (dto.location.name !== undefined) updateData.locationName = dto.location.name;
      if (dto.location.address !== undefined) updateData.locationAddress = dto.location.address;
      if (dto.location.map_url !== undefined) updateData.locationMapUrl = dto.location.map_url;
    }
    if (dto.poster !== undefined) updateData.poster = dto.poster;
    if (dto.description !== undefined) updateData.description = dto.description;
    if (dto.status !== undefined) updateData.status = dto.status;

    const event = await eventRepository.update(id, updateData);
    return this.toDetailResponse(event);
  }

  async delete(id: string): Promise<void> {
    const existing = await eventRepository.findById(id);
    if (!existing) {
      throw new NotFoundException("Event");
    }
    await eventRepository.delete(id);
  }
}

export const eventService = new EventService();
