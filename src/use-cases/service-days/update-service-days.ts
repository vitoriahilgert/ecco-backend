import { ServiceDay } from "@prisma/client";
import { UpdateServiceDaysDTO } from "../../dtos/service-day-dto";
import { ServiceDayRepository } from "../../repository/service-days-repository";
import { prisma } from "../../lib/prisma";
import { ServiceDayError } from "../errors/api-error";

export class UpdateServiceDaysUseCase {
    constructor(private serviceDaysRepository: ServiceDayRepository) { }

    async execute(data: UpdateServiceDaysDTO): Promise<ServiceDay[]> {
        const { id, serviceId, period, date } = data

        if (!serviceId) {
            throw new ServiceDayError("Service ID is required.", 400)
        }

        const service = await prisma.service.findUnique({
            where: { id: serviceId },
            include: { serviceDays: true },
        })

        if (!service) {
            throw new ServiceDayError("Service does not exist.", 404)
        }

        if (service.serviceDays.length === 0) {
            throw new ServiceDayError("No service days found to update.", 400)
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
        console.log(updatedServiceDays)
        return updatedServiceDays
    }
}