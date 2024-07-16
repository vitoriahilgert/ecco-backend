import { FastifyReply, FastifyRequest } from 'fastify'
import { createReservationDTOSchema } from '../../../dtos/reservation/reservation-dto'
import { ReservationError } from '../../../use-cases/errors/reservation-error'
import { PrismaReservationRepository } from '../../../repository/prisma/prisma-reservation-repository'

export async function createReservation(
  request: FastifyRequest,
  response: FastifyReply,
) {
  const registerBodySchema = createReservationDTOSchema.parse(request.body)
  try {
    const reservationRepository = new PrismaReservationRepository()
    const createReservationUseCase = new createReservationUseCase(
      reservationRepository,
    )
    const reservation =
      await createReservationUseCase.execute(registerBodySchema)
    return response.status(201).send(reservation)
  } catch (error) {
    if (error instanceof ReservationError) {
      return response.status(error.status).send({ message: error.message })
    }
  }
}
