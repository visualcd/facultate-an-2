export class AppError extends Error {
  constructor(
    public statusCode: number,
    public message: string,
    public isOperational: boolean = true,
    public details?: Record<string, unknown>
  ) {
    super(message);
    Object.setPrototypeOf(this, AppError.prototype);
    this.name = this.constructor.name;
    Error.captureStackTrace(this, this.constructor);
  }
}

export class ValidationError extends AppError {
  constructor(message: string, public fields?: Record<string, string>) {
    super(400, message, true, { fields });
  }
}

export class AuthenticationError extends AppError {
  constructor(message: string = 'Autentificare eșuată') {
    super(401, message);
  }
}

export class AuthorizationError extends AppError {
  constructor(message: string = 'Acces interzis') {
    super(403, message);
  }
}

export class NotFoundError extends AppError {
  constructor(resource: string) {
    super(404, `${resource} nu a fost găsit`);
  }
}

export class ConflictError extends AppError {
  constructor(message: string) {
    super(409, message);
  }
}

export class DatabaseError extends AppError {
  constructor(message: string = 'Eroare la operația cu baza de date') {
    super(500, message, false);
  }
}

export class RateLimitError extends AppError {
  constructor(message: string = 'Prea multe cereri. Vă rugăm încercați mai târziu.') {
    super(429, message);
  }
}
