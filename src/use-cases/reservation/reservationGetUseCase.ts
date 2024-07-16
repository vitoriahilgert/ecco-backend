import { ReservationRepository } from '../../repository/reservation-repository'

export class GetManyReservationUseCase {
  constructor(private reservationRepositories: ReservationRepository) {}

  async execute() {
    const reservation = await this.reservationRepositories.findMany()
    return reservation
  }
}
