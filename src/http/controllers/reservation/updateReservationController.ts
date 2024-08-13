import { FastifyReply, FastifyRequest } from 'fastify'
import { PrismaReservationRepository } from '../../../repository/prisma/prismaReservationRepository'
import { ReservationError } from '../../../use-cases/errors/reservationError'
import { UpdateReservationUseCase } from '../../../use-cases/reservation/updateReservationUseCase'
import { createReservationDTOSchema } from '../../../dtos/reservation/reservationDTO'
import { PrismaServicesRepository } from '../../../repository/prisma/prismaServicesRepository'
import { PrismaUsersRepository } from '../../../repository/prisma/prismaUsersRepository'
import { UserError } from '../../../use-cases/errors/userErrors'
import { ServiceError } from '../../../use-cases/errors/apiError'

export async function reservationUpdate(request: FastifyRequest, response: FastifyReply) {
  try {
    const { id } = request.params as { id: string }
    const registerBodySchema = createReservationDTOSchema.parse(request.body)
    const reservationRepository = new PrismaReservationRepository()
    const serviceRepository = new PrismaServicesRepository()
    const userRepository = new PrismaUsersRepository()
    const updateReservationUseCase = new UpdateReservationUseCase(reservationRepository, userRepository, serviceRepository)
    await updateReservationUseCase.execute(id, registerBodySchema)
    return response.status(200).send({ message: 'Reservation updated' })
  } catch (error) {
    if (error instanceof ReservationError || error instanceof UserError || error instanceof ServiceError) {
      return response.status(error.status).send({ message: error.message })
    }
  }
}
