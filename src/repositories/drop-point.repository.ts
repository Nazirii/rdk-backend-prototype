import { prisma } from "../config/database";

export class DropPointRepository {
  async findFirst() {
    return prisma.dropPoint.findFirst();
  }

  async findById(id: number) {
    return prisma.dropPoint.findUnique({ where: { id } });
  }

  async upsert(data: { name: string; address: string; latitude: number; longitude: number }) {
    const existing = await this.findFirst();
    const googleMapsUrl = `https://maps.google.com/?q=${data.latitude},${data.longitude}`;

    if (existing) {
      return prisma.dropPoint.update({
        where: { id: existing.id },
        data: { ...data, googleMapsUrl },
      });
    }

    return prisma.dropPoint.create({
      data: { ...data, googleMapsUrl },
    });
  }
}

export const dropPointRepository = new DropPointRepository();
