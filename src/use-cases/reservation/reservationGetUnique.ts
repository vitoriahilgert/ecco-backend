import { ReservationRepository } from '../../repository/reservation-repository'
import { IdReservationNotFoundError } from '../errors/reservation-error'

export class ReservationGetUniqueUseCase {
  constructor(private reservationRepository: ReservationRepository) {}

  async execute(id: string) {
    const reservation = await this.reservationRepository.findUnique(id)
    if (!reservation) {
      throw new IdReservationNotFoundError()
    }
    return reservation
  }
}
