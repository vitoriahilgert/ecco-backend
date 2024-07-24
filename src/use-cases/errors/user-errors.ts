export class UserError extends Error {
  public readonly status: number
  constructor(message: string, status: number) {
    super('User error: ' + message)
    this.status = status
  }
}

export class UserAlreadyExists extends UserError {
  constructor() {
    super('User already exists', 409)
  }
}

export class UserNotFound extends UserError {
  constructor() {
    super('User not found', 404)
  }
}

export class InvalidCredentialsError extends UserError {
  constructor() {
    super('Invalid credentials', 401)
  }
}

export class ResourceNotFound extends UserError {
  constructor() {
    super('Resource not found', 404)
  }
}

export class FullnameIsRequired extends UserError {
  constructor() {
    super('Fullname is required', 404)
  }
}

export class DocumentAlreadyVerified extends UserError {
  constructor() {
    super('Document already verified', 409)
  }
}

export class MissingData extends UserError {
  constructor() {
    super('Missing data', 400)
  }
}

export class MissingFieldsError extends UserError {
  constructor(fields: string[]) {
    super(`Missing fields: ${fields.join(', ')}`, 400)
  }
}

export class PhoneAlreadyExists extends UserError {
  constructor() {
    super('User with same Phone number already exists', 409)
  }
}

export class PhoneError extends UserError {
  constructor() {
    super('Phone number is invalid', 400)
  }
}

export class PasswordError extends UserError {
  constructor() {
    super('Password is invalid. More than 6 chars', 400)
  }
}

export class FullnameError extends UserError {
  constructor() {
    super('Fullname is invalid. More than 6 chars', 400)
  }
} 