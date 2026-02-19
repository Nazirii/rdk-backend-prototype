import { prisma } from "../config/database";

export class LandingConfigRepository {
  async findFirst() {
    return prisma.landingConfig.findFirst();
  }

  async upsert(data: Record<string, unknown>) {
    const existing = await this.findFirst();
    if (existing) {
      return prisma.landingConfig.update({ where: { id: existing.id }, data: data as any });
    }
    return prisma.landingConfig.create({ data: data as any });
  }
}

export const landingConfigRepository = new LandingConfigRepository();
