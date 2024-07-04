import { type Service } from "@prisma/client";
import { GetServiceDTO } from "../../dtos/service/service-dto";
import { ServiceRepository } from "../../repository/services-repository";
import { prisma } from "../../lib/prisma";
import { ServiceError } from "../errors/service-error";

export class DeleteServiceUseCase {
    constructor(private servicesRepository: ServiceRepository) { }

    async execute(data: GetServiceDTO): Promise<void> {
        const { id } = data

        const doesIdExist = await prisma.service.findUnique({
            where: { id: id }
        })

        if (!doesIdExist) {
            throw new ServiceError("Service does not exist.", 404)
        }

        await this.servicesRepository.remove(id)
    }
}