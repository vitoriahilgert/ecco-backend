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

export async function createReview(request: FastifyRequest, reply: FastifyReply) {
    try {
        const userRepository = new PrismaUsersRepository()
        const getUserProfileUseCase = new GetUserProfileUseCase(userRepository)
        const loggedUser = await getUserProfileUseCase.execute(request.user.sub)
        const data = CreateReviewDTOSchema.parse(request.body)
        const serviceRepository = new PrismaServicesRepository()
        const reservationRepository = new PrismaReservationRepository()
        const createReviewUseCase = new CreateReviewUseCase(reservationRepository, serviceRepository)
        const reservation = await createReviewUseCase.execute(loggedUser.email, data)
        return reply.status(201).send(reservation)
    } catch (error) {
        if (reservationErrorClasses.some(reservationError => error instanceof reservationError)
            || error instanceof ServiceNotFound) {
            return reply.status(error.status).send({
                message: error.message
            })
        }
        return reply.status(500).send({
            message: error
        })
    }
}