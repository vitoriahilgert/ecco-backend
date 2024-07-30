import { ReservationDTO } from '../../dtos/reservation/reservation-dto'
import { ReservationRepository } from '../../repository/reservation-repository'
import { IdReservationNotFoundError } from '../errors/reservation-error'

export class UpdateReservationUseCase {
  constructor(private reservationRepositories: ReservationRepository) { }

  async execute(id: string, body: ReservationDTO): Promise<void> {
    const _id = await this.reservationRepositories.findbyId(id)
    if (!_id) {
      throw new IdReservationNotFoundError()
    } else {
      await this.reservationRepositories.update(id, body)
    }
  }
}
