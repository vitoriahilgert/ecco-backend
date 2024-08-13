import { UUID } from 'crypto'
import { ReservationRepository } from '../../repository/reservationRepository'
import { IdReservationNotFoundError } from '../errors/reservationError'
import { GetReservationDTO } from '../../dtos/reservation/reservationDTO'

export class DeleteReservationUseCase {
  constructor(private reservationRepositories: ReservationRepository) { }

  async execute(data: GetReservationDTO): Promise<void> {
    const { id } = data

    const reservation = await this.reservationRepositories.findById(id)

    if (!reservation) {
      throw new IdReservationNotFoundError()
    }

    await this.reservationRepositories.delete(id)
  }
}
