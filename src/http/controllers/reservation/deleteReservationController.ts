import { FastifyReply, FastifyRequest } from 'fastify'
import { PrismaReservationRepository } from '../../../repository/prisma/prismaReservationRepository'
import { ReservationError } from '../../../use-cases/errors/reservationError'
import { DeleteReservationUseCase } from '../../../use-cases/reservation/deleteReservationUseCase'
import { UUID } from 'crypto'
import { GetReservationDTOSchema } from '../../../dtos/reservation/reservationDTO'

export async function deleteReservation(request: FastifyRequest, response: FastifyReply) {
  const data = GetReservationDTOSchema.parse(request.params)
  try {
    const reservationsRepository = new PrismaReservationRepository()
    const deleteReservationUseCase = new DeleteReservationUseCase(reservationsRepository)
    await deleteReservationUseCase.execute(data)
    return response.status(204).send()
  } catch (error) {
    if (error instanceof ReservationError) {
      return response.status(error.status).send({ message: error.message })
    }
    return response.status(500).send({
      message: "Internal server error"
    })
  }
}
