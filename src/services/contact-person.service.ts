import { contactPersonRepository } from "../repositories/contact-person.repository";
import {
  CreateContactPersonDto,
  UpdateContactPersonDto,
  ContactPersonResponse,
} from "../types/contact-person.types";
import { NotFoundException } from "../exceptions";
import { generateId } from "../utils";

type ContactPersonData = {
  id: string;
  role: string;
  name: string;
  phone: string;
};

export class ContactPersonService {
  toResponse(cp: ContactPersonData): ContactPersonResponse {
    return {
      id: cp.id,
      role: cp.role,
      name: cp.name,
      phone: cp.phone,
    };
  }

  async findAll(): Promise<ContactPersonResponse[]> {
    const contacts = await contactPersonRepository.findAll();
    return contacts.map((c) => this.toResponse(c));
  }

  async create(dto: CreateContactPersonDto): Promise<ContactPersonResponse> {
    const cp = await contactPersonRepository.create({
      id: generateId("cp"),
      ...dto,
    });
    return this.toResponse(cp);
  }

  async update(id: string, dto: UpdateContactPersonDto): Promise<ContactPersonResponse> {
    const existing = await contactPersonRepository.findById(id);
    if (!existing) {
      throw new NotFoundException("Contact Person");
    }
    const cp = await contactPersonRepository.update(id, dto);
    return this.toResponse(cp);
  }

  async delete(id: string): Promise<void> {
    const existing = await contactPersonRepository.findById(id);
    if (!existing) {
      throw new NotFoundException("Contact Person");
    }
    await contactPersonRepository.delete(id);
  }
}

export const contactPersonService = new ContactPersonService();
