import { prisma } from "../config/database";
import { CreateBankDto, UpdateBankDto } from "../types/bank.types";

export class BankRepository {
  async findAll() {
    return prisma.bank.findMany({ orderBy: { bankName: "asc" } });
  }

  async findById(id: string) {
    return prisma.bank.findUnique({ where: { id } });
  }

  async create(data: CreateBankDto & { id: string }) {
    return prisma.bank.create({
      data: {
        id: data.id,
        bankName: data.bankName,
        accountNumber: data.accountNumber,
        accountName: data.accountName,
        logo: data.logo,
        isActive: data.isActive ?? true,
      },
    });
  }

  async update(id: string, data: UpdateBankDto) {
    return prisma.bank.update({ where: { id }, data: data as any });
  }

  async delete(id: string) {
    return prisma.bank.delete({ where: { id } });
  }
}

export const bankRepository = new BankRepository();
