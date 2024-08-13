export class ReservationError extends Error {
  public readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.status = status;
    Object.setPrototypeOf(this, new.target.prototype); // Corrige a cadeia de protótipos
  }
}

export class IdReservationNotFoundError extends ReservationError {
  constructor() {
    super('Reservation not found', 404);
  }
}

export class ReservationDatesOnDifferentDaysError extends ReservationError {
  constructor() {
    super('The starting date and the end date must have the same day.', 400);
  }
}

export class ReservationDateNotOnServiceDaysError extends ReservationError {
  constructor() {
    super('The date must be availiable in the possible service days.', 400);
  }
}

export class ReservationEndTimeError extends ReservationError {
  constructor() {
    super('The starting time must be smaller than the end time.', 400);
  }
}

export class ReservationDateTooOldError extends ReservationError {
  constructor() {
    super('The informed date must be bigger than the current date', 400);
  }
}

export class ReservationWrongPeriodError extends ReservationError {
  constructor() {
    super("The informed time must respect the service's period.", 400);
  }
}

export class ReservationNotCreatedError extends ReservationError {
  constructor() {
    super('Reservation not created', 500);
  }
}

export class ReservationNotUpdatedError extends ReservationError {
  constructor() {
    super('Reservation not updated', 500);
  }
}

export class ReservationUpdateStatusNotAllowedError extends ReservationError {
  constructor() {
    super('Reservation status is not allowed to be updated', 401);
  }
}

export class ReservationCannotUpdateToThisStatusError extends ReservationError {
  constructor() {
    super('Reservation cannot be updated to this status', 401);
  }
}

export class ReservationEmptyRejectionReasonError extends ReservationError {
  constructor() {
    super('Reservation rejection reason cannot be empty when rejecting a reservation', 400);
  }
}

export class ReservationNotEmptyRejectionReasonError extends ReservationError {
  constructor() {
    super('Reservation rejection reason must be empty when a reservation is not being rejected', 400);
  }
}

export class ReservationExpiredError extends ReservationError {
  constructor() {
    super('Cannot update the status of a reservation that has expired. Status = COMPLETED', 401);
  }
}

export class ReservationUserRoleError extends ReservationError {
  constructor() {
    super('User is not a part of this reservation', 401);
  }
}

export class ReservationReviewNotAllowedError extends ReservationError {
  constructor() {
    super('Review can only occur when a service is completed', 401)
  }
}

export const reservationErrorClasses = [
  IdReservationNotFoundError,
  ReservationNotCreatedError,
  ReservationNotUpdatedError,
  ReservationUpdateStatusNotAllowedError,
  ReservationCannotUpdateToThisStatusError,
  ReservationEmptyRejectionReasonError,
  ReservationNotEmptyRejectionReasonError,
  ReservationExpiredError,
  ReservationUserRoleError,
  ReservationReviewNotAllowedError
];