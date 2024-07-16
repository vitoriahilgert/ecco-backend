import { FastifyReply, FastifyRequest } from 'fastify'
import { PrismaReservationRepository } from '../../../repository/prisma/prisma-reservation-repository'
import { ReservationError } from '../../../use-cases/errors/reservation-error'
import { DeleteReservationUseCase } from '../../../use-cases/reservation/resevationDeleteUseCase'

export async function deleteReservation(
  request: FastifyRequest,
  response: FastifyReply,
) {
  const { id } = request.params as { id: string }
  try {
    const reservationRepository = new PrismaReservationRepository()
    const deleteReservationUseCase = new DeleteReservationUseCase(
      reservationRepository,
    )
    await deleteReservationUseCase.execute(id)
    return response.status(200).send({ message: 'Reservation deleted' })
  } catch (error) {
    if (error instanceof ReservationError) {
      return response.status(error.status).send({ message: error.message })
    }
  }
}
