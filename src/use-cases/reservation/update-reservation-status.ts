import { UUID } from "crypto";
import { PrismaReservationRepository } from "../../repository/prisma/prisma-reservation-repository";
import { UpdateReservationStatusDTO } from "../../dtos/reservation/reservation-dto";
import { Reservation } from "@prisma/client";
import { ReservationRepository } from "../../repository/reservation-repository";
import { IdReservationNotFoundError, ReservationCannotUpdateToThisStatusError, ReservationEmptyRejectionReasonError, ReservationExpiredError, ReservationNotEmptyRejectionReasonError, ReservationUpdateStatusNotAllowedError } from "../errors/reservation-error";
import { DateTime } from "luxon";
import { ServiceRepository } from "../../repository/services-repository";

export class UpdateReservationStatusUseCase {
    constructor(private reservationsRepository: ReservationRepository,
        private servicesRepository: ServiceRepository
    ) { }

    async execute(loggedUserEmail: string, id: UUID, data: UpdateReservationStatusDTO): Promise<void> {

        // TODO: verificar se é o prestador ou o cliente que está tentando atualizar
        // e limitar ou possibilitar atualizações de acordo com isso
        let { status, rejectionReason } = data

        const reservation = await this.reservationsRepository.findById(id)

        if (!reservation) {
            throw new IdReservationNotFoundError()
        }

        const service = await this.servicesRepository.findById(reservation.serviceId)

        if (status !== "REJECTED" && rejectionReason) {
            throw new ReservationNotEmptyRejectionReasonError()
        } else if (status === "REJECTED" && !rejectionReason) {
            throw new ReservationEmptyRejectionReasonError()
        }

        const currentTime_DT = DateTime.now()
        const reservationStartingTime_DT = DateTime.fromISO(reservation.startingTime.toISOString(), { setZone: true })
        const reservationEndTime_DT = DateTime.fromISO(reservation.endTime.toISOString(), { setZone: true })

        // caso em que o serviço já ocorreu no momento de chamar a rota
        if (reservationEndTime_DT <= currentTime_DT) {
            status = "COMPLETED"
            await this.atualizarStatus(id, data)
            if (status !== "COMPLETED") {
                throw new ReservationExpiredError()
            }
        }
        // caso em que o serviço está ocorrendo no momento de chamar a rota
        if (reservationStartingTime_DT <= currentTime_DT) {
            throw new ReservationUpdateStatusNotAllowedError()
        }

        if (reservation?.status === "REQUESTED" && loggedUserEmail === service?.userEmail) { // verificando se é o prestador do serviço
            if (status === "COMPLETED" || status === "CANCELLED") {
                throw new ReservationCannotUpdateToThisStatusError()
            }
            await this.atualizarStatus(id, data) // atualizar status para negado ou aceito
        } else if (reservation?.status === "ACCEPTED") {
            if (status === "COMPLETED" || status === "REQUESTED" || status === "REJECTED") {
                throw new ReservationCannotUpdateToThisStatusError()
            }
            await this.atualizarStatus(id, data) // atualizar status para cancelado
        } else if (reservation?.status === "CANCELLED" || reservation?.status === "REJECTED" || reservation?.status === "COMPLETED") {
            throw new ReservationUpdateStatusNotAllowedError()
        }
    }
    async atualizarStatus(id: UUID, data: UpdateReservationStatusDTO): Promise<void> {
        await this.reservationsRepository.updateStatus(id, data)
    }
}