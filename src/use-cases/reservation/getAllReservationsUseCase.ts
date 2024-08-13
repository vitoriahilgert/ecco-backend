import { ReservationRepository } from '../../repository/reservationRepository'

export class GetManyReservationUseCase {
  constructor(private reservationRepositories: ReservationRepository) { }

  async execute() {
    const reservation = await this.reservationRepositories.findMany()
    return reservation
  }
}
