import { type Service } from "@prisma/client";
import { GetServiceDTO } from "../../dtos/service/service-dto";
import { ServiceRepository } from "../../repository/services-repository";
import { prisma } from "../../lib/prisma";
import { ServiceError } from "../errors/api-error";

export class GetServiceByIdUseCase {
    constructor(private servicesRepository: ServiceRepository) { }

    async execute(data: GetServiceDTO): Promise<Service | null> {
        const service = await this.servicesRepository.findById(data.id)

        if (!service) {
            throw new ServiceError("Service does not exist.", 404)
        }

        return service
    }
}