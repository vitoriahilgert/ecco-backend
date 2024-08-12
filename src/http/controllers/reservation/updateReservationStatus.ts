import { UUID } from "crypto";
import { FastifyReply, FastifyRequest } from "fastify";
import { UpdateReservationStatusDTOSchema } from "../../../dtos/reservation/reservation-dto";
import { PrismaReservationRepository } from "../../../repository/prisma/prisma-reservation-repository";
import { UpdateReservationStatusUseCase } from "../../../use-cases/reservation/update-reservation-status";
import { ReservationError, reservationErrorClasses, } from "../../../use-cases/errors/reservation-error";
import { PrismaServicesRepository } from "../../../repository/prisma/prisma-services-repository";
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
        if (error instanceof ReservationError) {
            return reply.status(error.status).send({
                message: error.message
            })
        }
    }
}