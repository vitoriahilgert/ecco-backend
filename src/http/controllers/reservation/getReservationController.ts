import { FastifyReply, FastifyRequest } from 'fastify'
import { ReservationError } from '../../../use-cases/errors/reservationError'
import { PrismaReservationRepository } from '../../../repository/prisma/prismaReservationRepository'
import { GetManyReservationUseCase } from '../../../use-cases/reservation/getAllReservationsUseCase'

export async function getReservation(request: FastifyRequest, response: FastifyReply) {
  try {
    const ReservationRepository = new PrismaReservationRepository()
    const getManyReservationUseCase = new GetManyReservationUseCase(ReservationRepository)
    const reservations = await getManyReservationUseCase.execute()
    return response.status(200).send(reservations)
  } catch (error) {
    if (error instanceof ReservationError) {
      return response.status(500).send({ message: error.message })
    }
  }
}
