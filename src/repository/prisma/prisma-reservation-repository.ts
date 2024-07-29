import { Prisma, Reservation } from '@prisma/client'
import { prisma } from '../../lib/prisma'
import { ReservationRepository } from '../reservation-repository'
import { CreateReservationDTO, UpdateReservationStatusDTO } from '../../dtos/reservation/reservation-dto'
import { UUID } from 'crypto'

export class PrismaReservationRepository implements ReservationRepository {
  async create(data: CreateReservationDTO) {
    const reservation = await prisma.reservation.create({
      data,
    })
    return reservation
  }
  async findMany() {
    return prisma.reservation.findMany()
  }

  // TODO: refactor criando um metodo separado em message para deleção por reserva
  async delete(id: string): Promise<void> {
    await prisma.message.deleteMany({
      where: {
        reservationID: id,
      },
    });
    await prisma.reservation.delete({
      where: { id },
    });
  }

  async findById(id: string): Promise<Reservation | null> {
    return await prisma.reservation.findUnique({
      where: {
        id,
      },
    })
  }

  async removeByService(serviceId: string): Promise<void> {
    await prisma.reservation.deleteMany({
      where: { serviceId }
    })
  }

  async update(id: string, data: Prisma.ReservationUpdateInput): Promise<Reservation> {
    return await prisma.reservation.update({
      where: {
        id,
      },
      data,
    })
  }


  async updateStatus(id: string, data: UpdateReservationStatusDTO): Promise<Reservation> {
    return await prisma.reservation.update({
      where: { id },
      data
    })
  }

  async findUnique(id: string): Promise<Reservation | null> {
    return await prisma.reservation.findUnique({
      where: {
        id,
      },
    })
  }
}
