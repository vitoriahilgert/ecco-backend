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

    async execute(data: CreateReviewDTO): Promise<Reservation> {
        const { id, comment, rating } = data

        const reservation = await this.reservationsRepository.findById(id)

        if (!reservation) {
            throw new IdReservationNotFoundError()
        }

        // pegar o email do usuario autenticado e ver se é igual ao do cliente ou do prestador
        // e aí inserir nos campos correspondentes ao papel correto

        return reservation
    }
}