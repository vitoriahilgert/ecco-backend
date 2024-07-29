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

export class ReservationUpdateStatusNotAllowedError extends ReservationError {
  constructor() {
    super('Reservation status is not allowed to be updated', 400) //  REJECTED, CANCELLED, COMPLETED
  }
}

export class ReservationEmptyRejectionReasonError extends ReservationError {
  constructor() {
    super('Reservation rejection reason cannot be empty when rejecting a reservation', 400)
  }
}

export class ReservationNotEmptyRejectionReasonError extends ReservationError {
  constructor() {
    super('Reservation rejection reason must be empty when a reservation is not being rejected', 400)
  }
}