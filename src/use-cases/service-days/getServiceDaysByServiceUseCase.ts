import { GetServiceDayDTO } from "../../dtos/service/serviceDayDTO";
import { ServiceDayRepository } from "../../repository/serviceDaysRepository";
import { prisma } from "../../lib/prisma";
import { ServiceDayError } from "../errors/apiError";
import { ServiceDay } from "@prisma/client";

export class GetServiceDaysByServiceUseCase {
    constructor(private serviceDaysRepository: ServiceDayRepository) { }

    async execute(data: GetServiceDayDTO): Promise<ServiceDay[]> {
        const serviceDays = await this.serviceDaysRepository.findByService(data.id)

        if (!serviceDays) {
            throw new ServiceDayError("Service does not exist.", 404)
        }

        return serviceDays
    }
}