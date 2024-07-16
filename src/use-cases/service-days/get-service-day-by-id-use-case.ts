import { ServiceDay } from "@prisma/client"
import { GetServiceDayDTO } from "../../dtos/service/service-day-dto"
import { ServiceDayRepository } from "../../repository/service-days-repository"
import { prisma } from "../../lib/prisma"
import { ServiceDayError } from "../errors/api-error"

export class GetServiceDayByIdUseCase {
    constructor(private serviceDaysRepository: ServiceDayRepository) { }

    async execute(data: GetServiceDayDTO): Promise<ServiceDay | null> {
        const serviceDay = await this.serviceDaysRepository.findById(data.id)

        if (!serviceDay) {
            throw new ServiceDayError("Service day does not exist.", 404)
        }

        return serviceDay
    }
}