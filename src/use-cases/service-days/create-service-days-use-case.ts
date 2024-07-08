import { ServiceDay } from "@prisma/client";
import { CreateServiceDaysDTO } from "../../dtos/service-day-dto";
import { ServiceDayRepository } from "../../repository/service-days-repository";
import { prisma } from "../../lib/prisma";
import { ServiceDayError } from "../errors/api-error";

export class CreateServiceDaysUseCase {
    constructor(private serviceDaysRepository: ServiceDayRepository) { }

    async execute(data: CreateServiceDaysDTO): Promise<ServiceDay[]> {
        const { date, period, serviceId } = data
        const serviceDays: CreateServiceDaysDTO[] = []

        const service = await prisma.service.findUnique({
            where: { id: serviceId },
            include: { serviceDays: true },
        })

        if (!service) {
            throw new ServiceDayError("Service does not exist.", 404)
        }

        const maximumDate = new Date(service.createdAt);
        maximumDate.setDate(maximumDate.getDate() + 4);
        if (date > maximumDate) {
            throw new ServiceDayError("The informed date cannot be bigger than 4 days after the service was created.", 400)
        }

        if (new Date(date) < new Date()) {
            throw new ServiceDayError("The informed date must be after the current date.", 400)
        }

        if (service.serviceDays.length > 0) {
            throw new ServiceDayError("The service days have already been informed.", 400)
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