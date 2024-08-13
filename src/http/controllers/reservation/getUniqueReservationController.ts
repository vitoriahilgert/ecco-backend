import { FastifyRequest, FastifyReply } from 'fastify'
import { PrismaReservationRepository } from '../../../repository/prisma/prismaReservationRepository'
import { ReservationGetUniqueUseCase } from '../../../use-cases/reservation/getReservationByIdUseCase'

export async function getUniqueReservation(request: FastifyRequest, reply: FastifyReply) {
  const { id } = request.params as { id: string }
  const ReservationRepository = new PrismaReservationRepository()
  const getUniqueReservationUseCase = new ReservationGetUniqueUseCase(ReservationRepository)
  const reservation = await getUniqueReservationUseCase.execute(id)

  if (!reservation) {
    reply.code(404).send({ message: 'Reservation not found' })
  } else {
    reply.code(200).send(reservation)
  }
}
