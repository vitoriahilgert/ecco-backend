import { ServiceDay, Service } from "@prisma/client";
import { CreateServiceDaysDTO } from "../../dtos/service/service-day-dto";
import { ServiceDayRepository } from "../../repository/service-days-repository";
import { ServiceDayError } from "../errors/api-error";
import { ServiceRepository } from "../../repository/services-repository";
import { ServiceWithRelations } from "../../repository/prisma/prisma-services-repository";

export class CreateServiceDaysUseCase {
    constructor(private serviceDaysRepository: ServiceDayRepository,
        private servicesRepository: ServiceRepository
    ) { }

    async execute(data: CreateServiceDaysDTO): Promise<ServiceDay[]> {
        const { serviceId, period, date } = data
        const serviceDays: CreateServiceDaysDTO[] = []

        const service = await this.servicesRepository.findById(serviceId) as ServiceWithRelations

        if (!service) {
            throw new ServiceDayError("Service does not exist.", 404)
        }

        if (service.serviceDays.length > 0) {
            throw new ServiceDayError("The service days have already been informed.", 409)
        }

        const maximumDate = new Date(service.createdAt)
        maximumDate.setDate(maximumDate.getDate() + 3)
        const informedDate = new Date(date)

        if (informedDate.getTime() > maximumDate.getTime()) {
            throw new ServiceDayError("The informed date cannot be bigger than 4 days after the service was created.", 400)
        }

        if (informedDate.getTime() < new Date().getTime()) {
            throw new ServiceDayError("The informed date must be bigger than the current date.", 400)
        }

        for (let i = 0; i < 4; i++) {
            const newDate = new Date(date);
            newDate.setDate(newDate.getDate() + i)
            console.log(newDate)

            serviceDays.push({
                date: newDate,
                period,
                serviceId
            })
        }

        const createdServices = await this.serviceDaysRepository.createByService(serviceDays)
        return createdServices
    }
}