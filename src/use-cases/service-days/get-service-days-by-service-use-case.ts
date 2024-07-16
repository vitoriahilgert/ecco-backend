import { GetServiceDayDTO } from "../../dtos/service/service-day-dto";
import { ServiceDayRepository } from "../../repository/service-days-repository";
import { prisma } from "../../lib/prisma";
import { ServiceDayError } from "../errors/api-error";
import { ServiceDay } from "@prisma/client";

export class GetServiceDaysByServiceUseCase {
    constructor(private serviceDaysRepository: ServiceDayRepository) { }

    async execute(data: GetServiceDayDTO): Promise<ServiceDay[]> {
        const serviceDays = await this.serviceDaysRepository.findByService(data.id)

        console.log(data.id)

        if (!serviceDays) {
            throw new ServiceDayError("Service does not exist.", 404)
        }

        return serviceDays
    }
}