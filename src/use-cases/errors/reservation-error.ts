export class ReservationError extends Error {
  public readonly status: number
  constructor(message: string, status: number) {
    super('Reservation error: ' + message)
    this.status = status
  }
}

export class IdReservationNotFoundError extends ReservationError {
  constructor() {
    super('Reservation not found', 404)
  }
}

export class ReservationNotCreatedError extends ReservationError {
  constructor() {
    super('Reservation not created', 500)
  }
}

export class ReservationNotUpdatedError extends ReservationError {
  constructor() {
    super('Reservation not updated', 500)
  }
}
