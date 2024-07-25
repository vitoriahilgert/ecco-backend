import { Reservation, Service } from "@prisma/client";
import { CreateReservationDTO } from "../../dtos/reservation/reservation-dto";
import { ReservationRepository } from "../../repository/reservation-repository";
import { ServiceRepository } from "../../repository/services-repository";
import { UsersRepositories } from "../../repository/users-repository";
import { ReservationError, ServiceError } from "../errors/api-error";
import { ServiceWithRelations } from "../../repository/prisma/prisma-services-repository";
import { log } from "console";
import { DateTime } from "luxon"
import { validateTimes } from "./utils/validateTimes";

export class CreateReservationUseCase {
    constructor(private reservationsRepository: ReservationRepository,
        private usersRepository: UsersRepositories,
        private servicesRepository: ServiceRepository
    ) { }

    async execute(data: CreateReservationDTO): Promise<Reservation> {
        const { userEmail, serviceId, startingTime, endTime } = data

        const user = await this.usersRepository.findbyEmail(userEmail)
        if (!user) {
            throw new ReservationError("User does not exist.", 404)
        }

        const service = await this.servicesRepository.findById(serviceId) as ServiceWithRelations
        if (!service) {
            throw new ServiceError("Service does not exist.", 404)
        }

        await validateTimes(service, startingTime, endTime)

        const createdReservation = await this.reservationsRepository.create({
            ...data
        })
        return createdReservation
    }
}