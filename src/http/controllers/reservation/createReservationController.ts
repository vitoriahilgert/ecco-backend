import { FastifyReply, FastifyRequest } from "fastify";
import { CreateReservationDTO, createReservationDTOSchema } from "../../../dtos/reservation/reservationDTO";
import { PrismaReservationRepository } from "../../../repository/prisma/prismaReservationRepository";
import { PrismaUsersRepository } from "../../../repository/prisma/prismaUsersRepository";
import { PrismaServicesRepository } from "../../../repository/prisma/prismaServicesRepository";
import { CreateReservationUseCase } from "../../../use-cases/reservation/createReservationUseCase";
import { AuthenticatedUser } from "../../../use-cases/reservation/utils/authenticatedUser";
import { ReservationError } from "../../../use-cases/errors/reservationError";
import { ServiceError } from "../../../use-cases/errors/apiError";
import { UserError } from "../../../use-cases/errors/userErrors";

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
    if (error instanceof ReservationError || error instanceof ServiceError || error instanceof UserError) {
      reply.status(error.status).send({
        message: error.message
      })
    }
    return reply.status(500).send({
      message: error
    })
  }
}
