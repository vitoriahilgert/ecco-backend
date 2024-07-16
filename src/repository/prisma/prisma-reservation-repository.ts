import { Prisma } from '@prisma/client'
import { prisma } from '../../lib/prisma'
import { ReservationRepository } from '../reservation-repository'
import { CreateReservationDTO } from '../../dtos/reservation/reservation-dto'

export class PrismaReservationRepository implements ReservationRepository {
    async create(data: CreateReservationDTO) {
        const reservation = await prisma.reservation.create({
            data,
        })
        return reservation
    }
}