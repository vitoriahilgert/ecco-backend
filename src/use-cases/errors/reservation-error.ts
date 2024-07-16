export class ReservationError extends Error {
  public readonly status: number
  constructor(message: string, status: number) {
    super('Reservation error: ' + message)
    this.status = status
  }
}
