import { ReservationRepository } from '../../repository/reservation-repository'
import { IdReservationNotFoundError } from '../errors/reservation-error'

export class DeleteReservationUseCase {
  constructor(private reservationRepositories: ReservationRepository) {}

  async execute(id: string): Promise<void> {
    const _id = await this.reservationRepositories.findbyId(id)
    if (!_id) {
      throw new IdReservationNotFoundError()
    } else {
      await this.reservationRepositories.delete(id)
    }
  }
}
