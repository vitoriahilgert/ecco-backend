import { FastifyReply, FastifyRequest } from "fastify";
import { CreateReviewDTOSchema } from "../../../dtos/reservation/reservationDTO";
import { profile } from "console";
import { PrismaUsersRepository } from "../../../repository/prisma/prismaUsersRepository";
import { GetUserProfileUseCase } from "../../../use-cases/users/getUserProfileUseCase";
import { PrismaServicesRepository } from "../../../repository/prisma/prismaServicesRepository";
import { PrismaReservationRepository } from "../../../repository/prisma/prismaReservationRepository";
import { CreateReviewUseCase } from "../../../use-cases/reservation/createReviewUseCase";
import { ReservationError, reservationErrorClasses } from "../../../use-cases/errors/reservationError";
import { ServiceNotFound } from "../../../use-cases/errors/serviceError";
import { AuthenticatedUser } from "../../../use-cases/reservation/utils/authenticatedUser";


export async function createReview(request: FastifyRequest, reply: FastifyReply) {
    try {
        const data = CreateReviewDTOSchema.parse(request.body)
        const serviceRepository = new PrismaServicesRepository()
        const reservationRepository = new PrismaReservationRepository()
        const createReviewUseCase = new CreateReviewUseCase(reservationRepository, serviceRepository)
        const loggedUserEmail = (request.user as AuthenticatedUser).sub
        const reservation = await createReviewUseCase.execute(loggedUserEmail, data)
        return reply.status(201).send(reservation)
    } catch (error) {
        if (error instanceof ReservationError || error instanceof ServiceNotFound) {
            return reply.status(error.status).send({
                message: error.message
            })
        }
        return reply.status(500).send({
            message: error
        })
    }
}