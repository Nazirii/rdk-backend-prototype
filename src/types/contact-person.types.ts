export interface CreateContactPersonDto {
  role: string;
  name: string;
  phone: string;
}

export interface UpdateContactPersonDto {
  role?: string;
  name?: string;
  phone?: string;
}

export interface ContactPersonResponse {
  id: string;
  role: string;
  name: string;
  phone: string;
}
