import { Reservation } from '@prisma/client'
import { CreateReservationDTO } from '../dtos/reservation/reservation-dto'

export interface ReservationRepository {
    create(data: CreateReservationDTO): Promise<Reservation>
}
