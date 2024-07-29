import { type Service } from "@prisma/client";
import { ServiceRepository } from "../../repository/services-repository";

export class GetAllServicesUseCase {
    constructor(private servicesRepository: ServiceRepository) { }

    async execute(): Promise<Service[]> {
        const services = await this.servicesRepository.findAll()
        return services
    }
}