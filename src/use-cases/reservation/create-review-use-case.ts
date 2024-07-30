import { Reservation } from "@prisma/client";
import { CreateReviewDTO } from "../../dtos/reservation/reservation-dto";
import { ReservationRepository } from "../../repository/reservation-repository";
import { ServiceRepository } from "../../repository/services-repository";
import { UsersRepositories } from "../../repository/users-repository";
import { IdReservationNotFoundError } from "../errors/reservation-error";

export class CreateReviewUseCase {
    constructor(private reservationsRepository: ReservationRepository,
        private usersRepository: UsersRepositories,
        private servicesRepository: ServiceRepository
    ) { }

    async execute(loggedUserEmail: string, data: CreateReviewDTO): Promise<Reservation> {
        const { id, comment, rating } = data

        const reservation = await this.reservationsRepository.findById(id)

        if (!reservation) {
            throw new IdReservationNotFoundError()
        }

        const service = await this.servicesRepository.findById(reservation.serviceId)

        if (!service) {
            // criar erro de service not found
        }

        if (loggedUserEmail === reservation.userEmail) {
            // é o cliente que está logado
            // portanto deve ser feita a avaliação do prestador
        } else if (loggedUserEmail === service?.userEmail) {
            // é o prestador que está logado
            // portando deve ser feita a avaliação do cliente
        } else {
            // o email logado não corresponde nem a prestador nem a cliente
            // criar erro
        }
        return reservation
    }
}