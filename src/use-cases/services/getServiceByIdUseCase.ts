import { type Service } from "@prisma/client";
import { GetServiceDTO } from "../../dtos/service/serviceDTO";
import { ServiceRepository } from "../../repository/servicesRepository";
import { prisma } from "../../lib/prisma";
import { ServiceError } from "../errors/apiError";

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