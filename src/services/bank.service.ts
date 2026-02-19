import { bankRepository } from "../repositories/bank.repository";
import { CreateBankDto, UpdateBankDto, BankResponse } from "../types/bank.types";
import { NotFoundException } from "../exceptions";
import { generateId } from "../utils";

type BankData = {
  id: string;
  bankName: string;
  accountNumber: string;
  accountName: string;
  logo: string | null;
  isActive: boolean;
};

export class BankService {
  toResponse(bank: BankData): BankResponse {
    return {
      id: bank.id,
      bank_name: bank.bankName,
      account_number: bank.accountNumber,
      account_name: bank.accountName,
      logo: bank.logo,
      is_active: bank.isActive,
    };
  }

  async findAll(): Promise<BankResponse[]> {
    const banks = await bankRepository.findAll();
    return banks.map((b) => this.toResponse(b));
  }

  async create(dto: CreateBankDto): Promise<BankResponse> {
    const bank = await bankRepository.create({
      id: generateId("bank"),
      ...dto,
    });
    return this.toResponse(bank);
  }

  async update(id: string, dto: UpdateBankDto): Promise<BankResponse> {
    const existing = await bankRepository.findById(id);
    if (!existing) {
      throw new NotFoundException("Bank");
    }
    const bank = await bankRepository.update(id, dto);
    return this.toResponse(bank);
  }

  async delete(id: string): Promise<void> {
    const existing = await bankRepository.findById(id);
    if (!existing) {
      throw new NotFoundException("Bank");
    }
    await bankRepository.delete(id);
  }
}

export const bankService = new BankService();
