import { FastifyReply, FastifyRequest } from 'fastify'
import { ReservationError } from '../../../use-cases/errors/reservation-error'
import { PrismaReservationRepository } from '../../../repository/prisma/prisma-reservation-repository'
import { GetManyReservationUseCase } from '../../../use-cases/reservation/reservationGetUseCase'

export async function reservationGet(
  request: FastifyRequest,
  response: FastifyReply,
) {
  try {
    const ReservationRepository = new PrismaReservationRepository()
    const getManyReservationUseCase = new GetManyReservationUseCase(
      ReservationRepository,
    )
    const reservations = await getManyReservationUseCase.execute()
    return response.status(200).send(reservations)
  } catch (error) {
    if (error instanceof ReservationError) {
      return response.status(500).send({ message: error.message })
    }
  }
}
