import { Prisma, Reservation } from '@prisma/client'
import { prisma } from '../../lib/prisma'
import { ReservationRepository } from '../reservation-repository'

export class PrismaReservationRepository implements ReservationRepository {
  async create(data: Prisma.ReservationCreateInput) {
    return prisma.reservation.create({
      data,
    })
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

  findbyId(id: string): Promise<Reservation | null> {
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
