import { userRepository } from "../repositories/user.repository";
import { CreateUserDto, UpdateUserDto, UserResponse } from "../types/user.types";
import { NotFoundException, HttpException } from "../exceptions";
import { generateId, getSkipTake, getPaginationMeta } from "../utils";
import { PaginationMeta } from "../utils/response";

export class UserService {
  private toResponse(user: {
    id: string;
    name: string;
    email: string;
    createdAt: Date;
    updatedAt: Date;
  }): UserResponse {
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      created_at: user.createdAt.toISOString(),
      updated_at: user.updatedAt.toISOString(),
    };
  }

  async findAll(
    page: number,
    limit: number
  ): Promise<{ data: UserResponse[]; pagination: PaginationMeta }> {
    const { skip, take } = getSkipTake(page, limit);
    const [users, total] = await Promise.all([
      userRepository.findAll(skip, take),
      userRepository.count(),
    ]);

    return {
      data: users.map((u) => this.toResponse(u)),
      pagination: getPaginationMeta(page, limit, total),
    };
  }

  async findById(id: string): Promise<UserResponse> {
    const user = await userRepository.findById(id);
    if (!user) {
      throw new NotFoundException("User");
    }
    return this.toResponse(user);
  }

  async create(dto: CreateUserDto): Promise<UserResponse> {
    const existing = await userRepository.findByEmail(dto.email);
    if (existing) {
      throw new HttpException("Email sudah digunakan", 400);
    }

    const user = await userRepository.create({
      id: generateId("usr"),
      ...dto,
    });

    return this.toResponse(user);
  }

  async update(id: string, dto: UpdateUserDto): Promise<UserResponse> {
    const existing = await userRepository.findById(id);
    if (!existing) {
      throw new NotFoundException("User");
    }

    if (dto.email && dto.email !== existing.email) {
      const emailExists = await userRepository.findByEmail(dto.email);
      if (emailExists) {
        throw new HttpException("Email sudah digunakan", 400);
      }
    }

    const user = await userRepository.update(id, dto);
    return this.toResponse(user);
  }

  async delete(id: string): Promise<void> {
    const existing = await userRepository.findById(id);
    if (!existing) {
      throw new NotFoundException("User");
    }
    await userRepository.delete(id);
  }
}

export const userService = new UserService();
