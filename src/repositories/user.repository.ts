import { prisma } from "../config/database";
import { CreateUserDto, UpdateUserDto } from "../types/user.types";

export class UserRepository {
  async findAll(skip: number = 0, take: number = 10) {
    return prisma.user.findMany({
      skip,
      take,
      orderBy: { createdAt: "desc" },
    });
  }

  async count() {
    return prisma.user.count();
  }

  async findById(id: string) {
    return prisma.user.findUnique({
      where: { id },
    });
  }

  async findByEmail(email: string) {
    return prisma.user.findUnique({
      where: { email },
    });
  }

  async create(data: CreateUserDto & { id: string }) {
    return prisma.user.create({
      data,
    });
  }

  async update(id: string, data: UpdateUserDto) {
    return prisma.user.update({
      where: { id },
      data,
    });
  }

  async delete(id: string) {
    return prisma.user.delete({
      where: { id },
    });
  }
}

export const userRepository = new UserRepository();
