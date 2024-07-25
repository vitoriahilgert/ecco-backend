import { FastifyReply, FastifyRequest } from 'fastify'
import { PrismaReservationRepository } from '../../../repository/prisma/prisma-reservation-repository'
import { ReservationError } from '../../../use-cases/errors/reservation-error'
import { UpdateReservationUseCase } from '../../../use-cases/reservation/reservationUpdateUserCase'
import { createReservationDTOSchema } from '../../../dtos/reservation/reservation-dto'
import { PrismaServicesRepository } from '../../../repository/prisma/prisma-services-repository'
import { PrismaUsersRepository } from '../../../repository/prisma/prisma-users-repository'

export async function reservationUpdate(
  request: FastifyRequest,
  response: FastifyReply,
) {
  try {
    const { id } = request.params as { id: string }
    const registerBodySchema = createReservationDTOSchema.parse(request.body)
    const reservationRepository = new PrismaReservationRepository()
    const serviceRepository = new PrismaServicesRepository()
    const userRepository = new PrismaUsersRepository()
    const updateReservationUseCase = new UpdateReservationUseCase(
      reservationRepository,
      userRepository,
      serviceRepository
    )
    await updateReservationUseCase.execute(id, registerBodySchema)
    return response.status(200).send({ message: 'Reservation updated' })
  } catch (error) {
    if (error instanceof ReservationError) {
      return response.status(error.status).send({ message: error.message })
    }
  }
}
