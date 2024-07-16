import { FastifyReply, FastifyRequest } from 'fastify'
import { PrismaReservationRepository } from '../../../repository/prisma/prisma-reservation-repository'
import { ReservationError } from '../../../use-cases/errors/reservation-error'
import { UpdateReservationUseCase } from '../../../use-cases/reservation/reservationUpdateUserCase'
import { createReservationDTOSchema } from '../../../dtos/reservation/reservation-dto'

export async function reservationUpdate(
  request: FastifyRequest,
  response: FastifyReply,
) {
  try {
    const { id } = request.params as { id: string }
    const registerBodySchema = createReservationDTOSchema.parse(request.body)
    const reservationRepository = new PrismaReservationRepository()
    const updateReservationUseCase = new UpdateReservationUseCase(
      reservationRepository,
    )
    await updateReservationUseCase.execute(id, registerBodySchema)
    return response.status(200).send({ message: 'Reservation updated' })
  } catch (error) {
    if (error instanceof ReservationError) {
      return response.status(error.status).send({ message: error.message })
    }
  }
}
