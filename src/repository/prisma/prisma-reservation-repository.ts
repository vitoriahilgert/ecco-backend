import { Prisma, Reservation } from '@prisma/client'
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
  async findMany() {
    return prisma.reservation.findMany()
  }

  async delete(id: string): Promise<void> {
    try {
      await prisma.message.deleteMany({
        where: {
          reservationID: id,
        },
      });
      await prisma.reservation.delete({
        where: { id },
      });
      console.log(`Reserva com id: ${id} deletada com sucesso`);
    } catch (error) {
      console.error(`Erro ao deletar reserva com id: ${id}`, error);
      throw error;
    }
  }

  async findbyId(id: string): Promise<Reservation | null> {
    return await prisma.reservation.findUnique({
      where: {
        id,
      },
    })
  }

  async update(
    id: string,
    data: Prisma.ReservationUpdateInput,
  ): Promise<Reservation> {
    return await prisma.reservation.update({
      where: {
        id,
      },
      data,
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
