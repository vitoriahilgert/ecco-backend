import { Reservation, Service } from "@prisma/client";
import { CreateReservationDTO } from "../../dtos/reservation/reservationDTO";
import { ReservationRepository } from "../../repository/reservationRepository";
import { ServiceRepository } from "../../repository/servicesRepository";
import { UsersRepositories } from "../../repository/usersRepository";
import { ServiceWithRelations } from "../../repository/prisma/prismaServicesRepository";
import { validateTimes } from "./utils/validateTimes";
import { UserNotFound } from "../errors/userErrors";
import { ServiceNotFound } from "../errors/serviceError";

export class CreateReservationUseCase {
    constructor(private reservationsRepository: ReservationRepository,
        private usersRepository: UsersRepositories,
        private servicesRepository: ServiceRepository
    ) { }

    async execute(data: CreateReservationDTO): Promise<Reservation> {
        const { userEmail, serviceId, startingTime, endTime } = data

        const user = await this.usersRepository.findbyEmail(userEmail)
        if (!user) {
            throw new UserNotFound()
        }

        const service = await this.servicesRepository.findById(serviceId) as ServiceWithRelations
        if (!service) {
            throw new ServiceNotFound()
        }
        await validateTimes(service, startingTime, endTime)

        const createdReservation = await this.reservationsRepository.create({
            ...data
        })
        return createdReservation
    }
}