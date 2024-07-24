import { FastifyReply, FastifyRequest } from 'fastify'
import { PrismaReservationRepository } from '../../../repository/prisma/prisma-reservation-repository'
import { ReservationError } from '../../../use-cases/errors/reservation-error'
import { DeleteReservationUseCase } from '../../../use-cases/reservation/resevationDeleteUseCase'
import { UUID } from 'crypto'
import { GetReservationDTOSchema } from '../../../dtos/reservation/reservation-dto'

export async function deleteReservation(request: FastifyRequest, response: FastifyReply) {
  const data = GetReservationDTOSchema.parse(request.params)
  try {
    const reservationsRepository = new PrismaReservationRepository()
    const deleteReservationUseCase = new DeleteReservationUseCase(reservationsRepository)
    await deleteReservationUseCase.execute(data)
    console.log("chegou")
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
