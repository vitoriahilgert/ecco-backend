import { Reservation } from "@prisma/client";
import { CreateReservationDTO } from "../../dtos/reservation/reservation-dto";
import { ReservationRepository } from "../../repository/reservation-repository";
import { ServiceRepository } from "../../repository/services-repository";
import { UsersRepositories } from "../../repository/users-repository";
import { ReservationError, ServiceError } from "../errors/api-error";

export class CreateReservationUseCase {
    constructor(private reservationsRepository: ReservationRepository,
        private usersRepository: UsersRepositories,
        private servicesRepository: ServiceRepository
    ) { }

    async execute(data: CreateReservationDTO): Promise<Reservation> {
        const { userEmail, serviceId } = data

        const user = await this.usersRepository.findbyEmail(userEmail)
        if (!user) {
            throw new ReservationError("User does not exist.", 404)
        }

        const service = await this.servicesRepository.findById(serviceId)
        if (!service) {
            throw new ServiceError("Service does not exist.", 404)
        }

        // TODO: lógica de horário de início e horário de fim
        // os dias tem que ser um dos possíveis e os horários tem que corresponder ao horario do dia de serviço


        const createdReservation = await this.reservationsRepository.create({
            ...data
        })
        return createdReservation
    }

}