import { Prisma, Reservation } from '@prisma/client'
import { prisma } from '../../lib/prisma'
import { ReservationRepository } from '../reservation-repository'
import { CreateReservationDTO } from '../../dtos/reservation/reservation-dto'

export class PrismaReservationRepository implements ReservationRepository {
  findbyId(id: string): Promise<Reservation | null> {
    throw new Error('Method not implemented.')
  }
  async create(data: CreateReservationDTO) {
    const reservation = await prisma.reservation.create({
      data,
    })
    return reservation
  }
  async findMany() {
    return prisma.reservation.findMany()
  }

  async delete(id: string): Promise<void> {
    await prisma.reservation.delete({
      where: {
        id,
      },
    })
  }

  findById(id: string): Promise<Reservation | null> {
    return prisma.reservation.findUnique({
      where: {
        id,
      },
    })
  }

  update(
    id: string,
    data: Prisma.ReservationUpdateInput,
  ): Promise<Reservation> {
    return prisma.reservation.update({
      where: {
        id,
      },
      data,
    })
  }

  findUnique(id: string): Promise<Reservation | null> {
    return prisma.reservation.findUnique({
      where: {
        id,
      },
    })
  }
}
