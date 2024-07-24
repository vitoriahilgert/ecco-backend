import { GetServiceDTO } from "../../dtos/service/service-dto";
import { ServiceRepository } from "../../repository/services-repository";
import { ServiceError } from "../errors/api-error";
import { ServiceDayRepository } from "../../repository/service-days-repository";
import { ReservationRepository } from "../../repository/reservation-repository";

export class DeleteServiceUseCase {
    constructor(private servicesRepository: ServiceRepository,
        private serviceDaysRepository: ServiceDayRepository,
        private reservationsRepository: ReservationRepository) { }

    async execute(data: GetServiceDTO): Promise<void> {
        const { id } = data

        const service = await this.servicesRepository.findById(id)

        if (!service) {
            throw new ServiceError("Service does not exist.", 404)
        }

        await this.reservationsRepository.removeByService(id)
        await this.serviceDaysRepository.removeByService(id)
        await this.servicesRepository.remove(id)
    }
}