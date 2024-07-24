import { ServiceDay } from "@prisma/client";
import { UpdateServiceDaysDTO } from "../../dtos/service/service-day-dto";
import { ServiceDayRepository } from "../../repository/service-days-repository";
import { prisma } from "../../lib/prisma";
import { ServiceDayError } from "../errors/api-error";
import { ServiceRepository } from "../../repository/services-repository";
import { ServiceWithRelations } from "../../repository/prisma/prisma-services-repository";
import { UUID } from "crypto";

export class UpdateServiceDaysUseCase {
    constructor(private serviceDaysRepository: ServiceDayRepository,
        private servicesRepository: ServiceRepository) { }

    async execute(serviceId: UUID, data: UpdateServiceDaysDTO): Promise<ServiceDay[]> {
        const { period, date } = data

        const service = await this.servicesRepository.findById(serviceId) as ServiceWithRelations

        if (!service) {
            throw new ServiceDayError("Service does not exist.", 404)
        }

        if (service.serviceDays.length === 0) {
            throw new ServiceDayError("No service days found to update.", 404)
        }

        if (date) {
            const maximumDate = new Date(service.createdAt)
            maximumDate.setDate(maximumDate.getDate() + 3)
            const informedDate = new Date(date)

            if (informedDate.getTime() > maximumDate.getTime()) {
                throw new ServiceDayError("The informed date cannot be bigger than 4 days after the service was created.", 400)
            }

            if (informedDate.getTime() < new Date().getTime()) {
                throw new ServiceDayError("The informed date must be bigger than the current date.", 400)
            }
        }

        const updatedServiceDaysData = service.serviceDays.map((serviceDay, i) => {
            let updatedDate = null
            if (date) {
                updatedDate = new Date(date)
                updatedDate.setDate(updatedDate.getDate() + i)
            }
            return {
                id: serviceDay.id,
                period: period ?? serviceDay.period,
                date: updatedDate ?? serviceDay.date,
                serviceId: serviceDay.serviceId
            }
        })

        const updatedServiceDays = await this.serviceDaysRepository.updateByService(updatedServiceDaysData);
        return updatedServiceDays
    }
}