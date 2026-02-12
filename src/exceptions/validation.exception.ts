import { HttpException } from "./http.exception";

export class ValidationException extends HttpException {
  constructor(errors: unknown) {
    super("Validation error", 400, errors);
    this.name = "ValidationException";
  }
}
