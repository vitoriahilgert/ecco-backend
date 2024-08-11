import { FastifyReply, FastifyRequest } from "fastify";
import { CreateReviewDTOSchema } from "../../../dtos/reservation/reservation-dto";
import { profile } from "console";
import { PrismaUsersRepository } from "../../../repository/prisma/prisma-users-repository";
import { GetUserProfileUseCase } from "../../../use-cases/users/get-user-profile";
import { PrismaServicesRepository } from "../../../repository/prisma/prisma-services-repository";
import { PrismaReservationRepository } from "../../../repository/prisma/prisma-reservation-repository";
import { CreateReviewUseCase } from "../../../use-cases/reservation/create-review-use-case";
import { reservationErrorClasses } from "../../../use-cases/errors/reservation-error";
import { ServiceNotFound } from "../../../use-cases/errors/service-error";
import { AuthenticatedUser } from "../../../use-cases/reservation/utils/authenticatedUser";
import { ReservationError } from "../../../use-cases/errors/api-error";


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
        if (reservationErrorClasses.some(reservationError => error instanceof ReservationError)
            || error instanceof ServiceNotFound) {
            return reply.status((error as any).status).send({
                message: (error as any).message
            })
        }
        return reply.status(500).send({
            message: error
        })
    }
}