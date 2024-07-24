import { Reservation, Service } from "@prisma/client";
import { CreateReservationDTO } from "../../dtos/reservation/reservation-dto";
import { ReservationRepository } from "../../repository/reservation-repository";
import { ServiceRepository } from "../../repository/services-repository";
import { UsersRepositories } from "../../repository/users-repository";
import { ReservationError, ServiceError } from "../errors/api-error";
import { ServiceWithRelations } from "../../repository/prisma/prisma-services-repository";
import { log } from "console";
import { DateTime } from "luxon"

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
            throw new ReservationError("Service does not exist.", 404)
        }

        await this.validateTimes(service, startingTime, endTime)

        const createdReservation = await this.reservationsRepository.create({
            ...data
        })
        return createdReservation
    }

    async validateTimes(service: ServiceWithRelations, startingTime: Date, endTime: Date) {
        const currentTime_DT = DateTime.now()
        const startingTime_DT = DateTime.fromISO(startingTime.toISOString(), { setZone: true })
        const endTime_DT = DateTime.fromISO(endTime.toISOString(), { setZone: true })

        const serviceDays = service.serviceDays.map(serviceDay => {
            return DateTime.fromISO(serviceDay.date.toISOString(), { setZone: true }).day
        })
        const period = service.serviceDays[0].period

        if (startingTime_DT.day !== endTime_DT.day) {
            throw new ReservationError("The starting date and the end date must have the same day.", 400);
        }

        if (!serviceDays.includes(startingTime_DT.day)) {
            throw new ReservationError("The date must be availiable in the possible service days.", 400)
        }

        if (startingTime_DT >= endTime_DT) {
            throw new ReservationError("The starting time must be smaller than the end time.", 400)
        }

        if (startingTime_DT && (startingTime_DT.toISO() < currentTime_DT.toISO())) {
            throw new ReservationError("The informed date must be bigger than the current date.", 400)
        }

        if ((period === "MORNING" && (startingTime_DT.hour < 6 || endTime_DT.hour > 12)) ||
            (period === "AFTERNOON" && (startingTime_DT.hour < 12 || endTime_DT.hour > 18))) {
            throw new ReservationError("The informed time must respect the service's period.", 400)
        }
    }
}