import { UUID } from "crypto";
import { FastifyReply, FastifyRequest } from "fastify";
import { UpdateReservationStatusDTOSchema } from "../../../dtos/reservation/reservation-dto";
import { PrismaReservationRepository } from "../../../repository/prisma/prisma-reservation-repository";
import { UpdateReservationStatusUseCase } from "../../../use-cases/reservation/update-reservation-status";
import { ReservationError } from "../../../use-cases/errors/api-error";
import { reservationErrorClasses, ReservationNotEmptyRejectionReasonError } from "../../../use-cases/errors/reservation-error";
import { PrismaServicesRepository } from "../../../repository/prisma/prisma-services-repository";
import { PrismaUsersRepository } from "../../../repository/prisma/prisma-users-repository";
import { GetUserProfileUseCase } from "../../../use-cases/users/get-user-profile";
import { AuthenticatedUser } from "../../../use-cases/reservation/utils/authenticatedUser";

export async function reservationUpdateStatus(request: FastifyRequest, reply: FastifyReply) {
    try {
        const { id } = request.params as { id: UUID }
        const data = UpdateReservationStatusDTOSchema.parse(request.body)
        const reservationRepository = new PrismaReservationRepository()
        const serviceRepository = new PrismaServicesRepository()
        const updateReservationStatusUseCase = new UpdateReservationStatusUseCase(reservationRepository, serviceRepository)
        const loggedUserEmail = (request.user as AuthenticatedUser).sub
        await updateReservationStatusUseCase.execute(loggedUserEmail, id, data)
        return reply.status(200).send({ message: 'Reservation updated' })
    } catch (error) {
        if (reservationErrorClasses.some(reservationError => error instanceof reservationError)) {
            return reply.status(error.status).send({
                message: error.message
            })
        }
        return reply.status(500).send({
            message: error
        })
    }
}