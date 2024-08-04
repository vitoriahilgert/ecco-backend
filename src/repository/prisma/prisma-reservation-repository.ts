import { Prisma, Reservation, ReservationStatus } from '@prisma/client'
import { prisma } from '../../lib/prisma'
import { ReservationRepository } from '../reservation-repository'
import { CreateReservationDTO, CreateReviewDTO, UpdateReservationStatusDTO, UserRole } from '../../dtos/reservation/reservation-dto'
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
  async findAvaliationAverage(email: string): Promise<number> {
      const reservations = await prisma.reservation.findMany({
        where: {
          userEmail: email,
        },
        select: {
          ratingReviewForClient: true,
          ratingReviewForProvider: true,
      }})

      return reservations.reduce((acc, curr) => {
        return acc + ((curr.ratingReviewForClient ?? 0) + (curr.ratingReviewForProvider ?? 0)) / 2
      }, 0) / reservations.length
    }
    
    async findAvaliationAverageProvider(email: string): Promise<number> {
      const reservations = await prisma.reservation.findMany({
        where: {
          userEmail: email,
        },
        select: {
          ratingReviewForProvider: true,
      }})

      return reservations.reduce((acc, curr) => {
        return acc + (curr.ratingReviewForProvider ?? 0)
      }, 0) / reservations.length
    }

    async checkIfReservationIsFinished(id:string){
      const reservation = await prisma.reservation.findUnique({
        where: {
          id,
        },
      })
      if(reservation?.status === 'COMPLETED' as ReservationStatus){
        return true
      }
      return false
    }
  async createReview(role: UserRole, data: CreateReviewDTO): Promise<Reservation> {
    let review: any
    if (role === UserRole.CLIENT) {
      review = {
        commentReviewForProvider: data.comment,
        ratingReviewForProvider: data.rating
      }
    } else {
      review = {
        commentReviewForClient: data.comment,
        ratingReviewForClient: data.rating
      }
    }

    return await prisma.reservation.update({
      where: { id: data.id },
      data: review
    })
  }
}
