import { ReservationRepository } from '../../repository/reservation-repository'
import { IdReservationNotFoundError } from '../errors/reservation-error'
import { finishReservation } from './utils/finishReservation'

export class ReservationGetUniqueUseCase {
  constructor(private reservationRepository: ReservationRepository) {}

  async execute(id: string) {
    const reservation = await this.reservationRepository.findUnique(id)
    if (!reservation) {
      throw new IdReservationNotFoundError()
    }
    await finishReservation(id)
    return reservation
  }
}
