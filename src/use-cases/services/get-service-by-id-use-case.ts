import { type Service } from "@prisma/client";
import { GetServiceDTO } from "../../dtos/service/service-dto";
import { ServiceRepository } from "../../repository/services-repository";
import { prisma } from "../../lib/prisma";
import { ServiceError } from "../errors/service-error";

export class GetServiceByIdUseCase {
    constructor(private servicesRepository: ServiceRepository) { }

    async execute(data: GetServiceDTO): Promise<Service | null> {
        const { id } = data

        const doesIdExists = await prisma.service.findUnique({
            where: { id: id }
        })

        if (!doesIdExists) {
            throw new ServiceError("Service does not exist.", 404)
        }

        const serviceToReturn = await this.servicesRepository.findById(id)
        return serviceToReturn
    }
}