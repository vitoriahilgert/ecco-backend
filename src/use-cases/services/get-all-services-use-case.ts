import { type Service } from "@prisma/client";
import { GetServiceDTO } from "../../dtos/service/service-dto";
import { ServiceRepository } from "../../repository/services-repository";
import { prisma } from "../../lib/prisma";
import { ServiceError } from "../errors/service-error";

export class GetAllServicesUseCase {
    constructor(private servicesRepository: ServiceRepository) { }

    async execute(): Promise<Service[]> {
        const services = await this.servicesRepository.findAll()
        return services
    }
}