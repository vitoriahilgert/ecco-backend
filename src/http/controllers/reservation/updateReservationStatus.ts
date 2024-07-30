import { UUID } from "crypto";
import { FastifyReply, FastifyRequest } from "fastify";
import { UpdateReservationStatusDTOSchema } from "../../../dtos/reservation/reservation-dto";
import { PrismaReservationRepository } from "../../../repository/prisma/prisma-reservation-repository";
import { UpdateReservationStatusUseCase } from "../../../use-cases/reservation/update-reservation-status";
import { ReservationError } from "../../../use-cases/errors/api-error";
import { reservationErrorClasses, ReservationNotEmptyRejectionReasonError } from "../../../use-cases/errors/reservation-error";

export async function reservationUpdateStatus(request: FastifyRequest, reply: FastifyReply) {
    try {
        const { id } = request.params as { id: UUID }
        const data = UpdateReservationStatusDTOSchema.parse(request.body)
        const reservationRepository = new PrismaReservationRepository()
        const updateReservationStatusUseCase = new UpdateReservationStatusUseCase(reservationRepository)
        await updateReservationStatusUseCase.execute(id, data)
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