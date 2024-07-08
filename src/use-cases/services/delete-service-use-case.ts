import { type Service } from "@prisma/client";
import { GetServiceDTO } from "../../dtos/service/service-dto";
import { ServiceRepository } from "../../repository/services-repository";
import { prisma } from "../../lib/prisma";
import { ServiceError } from "../errors/api-error";
import { ServiceDayRepository } from "../../repository/service-days-repository";

export class DeleteServiceUseCase {
    constructor(private servicesRepository: ServiceRepository,
        private serviceDaysRepository: ServiceDayRepository) { }

    async execute(data: GetServiceDTO): Promise<void> {
        const { id } = data

        const doesIdExist = await prisma.service.findUnique({
            where: { id }
        })

        if (!doesIdExist) {
            throw new ServiceError("Service does not exist.", 404)
        }

        await this.serviceDaysRepository.removeByService(id)
        await this.servicesRepository.remove(id)
    }
}

/*
TODO:
analisar o que fazer em relação à data
implementar update serviceDays, que consiste em atualizar os dias 
    informando o dia inicial
    ou atualizar o período de todos os dias
*/