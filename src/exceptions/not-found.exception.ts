import { HttpException } from "./http.exception";

export class NotFoundException extends HttpException {
  constructor(resource: string = "Resource") {
    super(`${resource} tidak ditemukan`, 404);
    this.name = "NotFoundException";
  }
}
