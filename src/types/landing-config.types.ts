import { BankResponse } from "./bank.types";
import { ContactPersonResponse } from "./contact-person.types";
import { DropPointResponse } from "./drop-point.types";

export interface DonationConfigResponse {
  money_donation: {
    banks: BankResponse[];
    qris: {
      label: string | null;
      image: string | null;
      description: string | null;
    };
  };
  logistic_donation: {
    drop_point: DropPointResponse | null;
    needed_items: string[];
    instructions: string[];
  };
  contact_persons: ContactPersonResponse[];
}

export interface UpdateDonationConfigDto {
  money_donation?: {
    qris?: {
      label?: string;
      image?: string;
      description?: string;
    };
  };
  logistic_donation?: {
    drop_point?: {
      name: string;
      address: string;
      latitude: number;
      longitude: number;
    };
    needed_items?: string[];
    instructions?: string[];
  };
  contact_persons?: Array<{
    role: string;
    name: string;
    phone: string;
  }>;
}
