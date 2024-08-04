import { Reservation } from "@prisma/client";
import { CreateReviewDTO, UserRole } from "../../dtos/reservation/reservation-dto";
import { ReservationRepository } from "../../repository/reservation-repository";
import { ServiceRepository } from "../../repository/services-repository";
import { IdReservationNotFoundError, ReservationReviewNotAllowedError, ReservationUserRoleError } from "../errors/reservation-error";
import { ServiceNotFound } from "../errors/service-error";

export class CreateReviewUseCase {
    constructor(private reservationsRepository: ReservationRepository,
        private servicesRepository: ServiceRepository
    ) { }

    async execute(loggedUserEmail: string, data: CreateReviewDTO): Promise<Reservation> {
        const { id, comment, rating } = data

        const reservation = await this.reservationsRepository.findById(id)

        if (!reservation) {
            throw new IdReservationNotFoundError()
        }

        if (reservation.status !== "COMPLETED") {
            throw new ReservationReviewNotAllowedError()
        }

        const service = await this.servicesRepository.findById(reservation.serviceId)

        if (!service) {
            throw new ServiceNotFound()
        }

        if (!(loggedUserEmail === reservation.userEmail) && !(loggedUserEmail === service?.userEmail)) {
            // o email logado não corresponde nem a prestador nem a cliente
            throw new ReservationUserRoleError()
        }

        const role = (loggedUserEmail === reservation.userEmail) ? UserRole.CLIENT : UserRole.PROVIDER

        const reservationWithReview = await this.reservationsRepository.createReview(role, data)
        return reservationWithReview
    }
}