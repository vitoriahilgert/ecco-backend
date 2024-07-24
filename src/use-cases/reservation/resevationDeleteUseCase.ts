import { UUID } from 'crypto'
import { ReservationRepository } from '../../repository/reservation-repository'
import { IdReservationNotFoundError } from '../errors/reservation-error'
import { GetReservationDTO } from '../../dtos/reservation/reservation-dto'

export class DeleteReservationUseCase {
  constructor(private reservationRepositories: ReservationRepository) { }

  async execute(data: GetReservationDTO): Promise<void> {
    const { id } = data

    const reservation = await this.reservationRepositories.findbyId(id)

    if (!reservation) {
      throw new IdReservationNotFoundError()
    }

    await this.reservationRepositories.delete(id)
  }
}
