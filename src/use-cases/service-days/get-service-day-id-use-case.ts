import { ServiceDay } from "@prisma/client"
import { GetServiceDayDTO } from "../../dtos/service-day-dto"
import { ServiceDayRepository } from "../../repository/service-days-repository"
import { prisma } from "../../lib/prisma"
import { ServiceDayError } from "../errors/api-error"

export class GetServiceDayByIdUseCase {
    constructor(private serviceDaysRepository: ServiceDayRepository) { }

    async execute(data: GetServiceDayDTO): Promise<ServiceDay | null> {
        const { id } = data

        const doesIdExists = await prisma.serviceDay.findUnique({
            where: { id: id }
        })

        if (!doesIdExists) {
            throw new ServiceDayError("Service day does not exist.", 404)
        }

        const serviceDayToReturn = await this.serviceDaysRepository.findById(id)
        return serviceDayToReturn
    }
}