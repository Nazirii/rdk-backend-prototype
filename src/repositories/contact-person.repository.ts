import { prisma } from "../config/database";
import { CreateContactPersonDto, UpdateContactPersonDto } from "../types/contact-person.types";

export class ContactPersonRepository {
  async findAll() {
    return prisma.contactPerson.findMany({ orderBy: { name: "asc" } });
  }

  async findById(id: string) {
    return prisma.contactPerson.findUnique({ where: { id } });
  }

  async create(data: CreateContactPersonDto & { id: string }) {
    return prisma.contactPerson.create({
      data: {
        id: data.id,
        role: data.role,
        name: data.name,
        phone: data.phone,
      },
    });
  }

  async update(id: string, data: UpdateContactPersonDto) {
    return prisma.contactPerson.update({ where: { id }, data: data as any });
  }

  async delete(id: string) {
    return prisma.contactPerson.delete({ where: { id } });
  }

  async deleteAll() {
    return prisma.contactPerson.deleteMany();
  }

  async createMany(data: Array<CreateContactPersonDto & { id: string }>) {
    return prisma.contactPerson.createMany({ data });
  }
}

export const contactPersonRepository = new ContactPersonRepository();
