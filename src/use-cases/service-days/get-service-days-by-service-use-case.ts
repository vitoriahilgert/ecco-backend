import { GetServiceDayDTO } from "../../dtos/service-day-dto";
import { ServiceDayRepository } from "../../repository/service-days-repository";
import { prisma } from "../../lib/prisma";
import { ServiceDayError } from "../errors/api-error";
import { ServiceDay } from "@prisma/client";

export class GetServiceDaysByServiceUseCase {
    constructor(private serviceDaysRepository: ServiceDayRepository) { }

    async execute(data: GetServiceDayDTO): Promise<ServiceDay[]> {
        const { id: serviceId } = data

        const doesIdExists = await prisma.service.findUnique({
            where: { id: serviceId }
        })

        if (!doesIdExists) {
            throw new ServiceDayError("Service does not exist.", 404)
        }

        return await this.serviceDaysRepository.findByService(serviceId)
    }
}