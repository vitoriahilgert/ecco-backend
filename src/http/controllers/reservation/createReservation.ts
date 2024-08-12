import { FastifyReply, FastifyRequest } from "fastify";
import { CreateReservationDTO, createReservationDTOSchema } from "../../../dtos/reservation/reservation-dto";
import { PrismaReservationRepository } from "../../../repository/prisma/prisma-reservation-repository";
import { PrismaUsersRepository } from "../../../repository/prisma/prisma-users-repository";
import { PrismaServicesRepository } from "../../../repository/prisma/prisma-services-repository";
import { CreateReservationUseCase } from "../../../use-cases/reservation/create-reservation-use-case";
import { AuthenticatedUser } from "../../../use-cases/reservation/utils/authenticatedUser";
import { ReservationError } from "../../../use-cases/errors/reservation-error";

export async function createReservation(request: FastifyRequest, reply: FastifyReply) {
  try {
    const requestBody = {
      ...request.body as Omit<CreateReservationDTO, 'userEmail'>,
      userEmail: (request.user as AuthenticatedUser).sub,
    }
    const data = createReservationDTOSchema.parse(requestBody)
    const reservationsRepository = new PrismaReservationRepository()
    const usersRepository = new PrismaUsersRepository()
    const servicesRepository = new PrismaServicesRepository()
    const createReservationUseCase = new CreateReservationUseCase(reservationsRepository, usersRepository, servicesRepository)
    const reservation = await createReservationUseCase.execute(data)
    return reply.status(201).send(reservation)
  } catch (error) {
    if (error instanceof ReservationError) {
      reply.status(error.status).send({
        message: error.message
      })
    }
    return reply.status(500).send({
      message: error
    })
  }
}
