export interface CreateBankDto {
  bankName: string;
  accountNumber: string;
  accountName: string;
  logo?: string;
  isActive?: boolean;
}

export interface UpdateBankDto {
  bankName?: string;
  accountNumber?: string;
  accountName?: string;
  logo?: string;
  isActive?: boolean;
}

export interface BankResponse {
  id: string;
  bank_name: string;
  account_number: string;
  account_name: string;
  logo: string | null;
  is_active: boolean;
}
