import { UUID } from "crypto";
import { PrismaReservationRepository } from "../../repository/prisma/prisma-reservation-repository";
import { UpdateReservationStatusDTO } from "../../dtos/reservation/reservation-dto";
import { Reservation } from "@prisma/client";
import { ReservationRepository } from "../../repository/reservation-repository";
import { IdReservationNotFoundError, ReservationEmptyRejectionReasonError, ReservationNotEmptyRejectionReasonError, ReservationUpdateStatusNotAllowedError } from "../errors/reservation-error";
import { DateTime } from "luxon";

export class UpdateReservationStatusUseCase {
    constructor(private reservationsRepository: ReservationRepository) { }

    async execute(id: UUID, data: UpdateReservationStatusDTO): Promise<void> {
        const { status, rejectionReason } = data

        const reservation = await this.reservationsRepository.findById(id)

        if (!reservation) {
            throw new IdReservationNotFoundError()
        }

        const currentTime_DT = DateTime.now()
        const reservationStartingTime_DT = DateTime.fromISO(reservation.startingTime.toISOString(), { setZone: true })
        const reservationEndTime_DT = DateTime.fromISO(reservation.endTime.toISOString(), { setZone: true })
        console.log(currentTime_DT)
        console.log(reservationStartingTime_DT)
        console.log(reservationEndTime_DT)


        // TODO: tratamento de hora pra ver se expirou para atualizar para COMPLETED

        if (status !== "REJECTED" && rejectionReason) {
            throw new ReservationNotEmptyRejectionReasonError()
        } else if (status === "REJECTED" && !rejectionReason) {
            throw new ReservationEmptyRejectionReasonError()
        }

        if (reservation?.status === "REQUESTED") {
            if (status === "COMPLETED" || status === "CANCELLED") {
                throw new ReservationUpdateStatusNotAllowedError()
            }
            this.atualizarStatus(id, data) // atualizar status
        } else if (reservation?.status === "ACCEPTED") {
            if ((status === "COMPLETED") || status === "REQUESTED" || status === "REJECTED") {
                throw new ReservationUpdateStatusNotAllowedError()
            }
            this.atualizarStatus(id, data) // atualizar status
        } else if (reservation?.status === "CANCELLED" || reservation?.status === "REJECTED" || reservation?.status === "COMPLETED") {
            throw new ReservationUpdateStatusNotAllowedError()
        }
    }
    async atualizarStatus(id: UUID, data: UpdateReservationStatusDTO): Promise<void> {
        await this.reservationsRepository.updateStatus(id, data)
    }
}