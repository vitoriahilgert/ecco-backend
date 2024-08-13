import { GetServiceDTO } from "../../dtos/service/serviceDTO";
import { ServiceRepository } from "../../repository/servicesRepository";
import { ServiceError } from "../errors/apiError";
import { ServiceDayRepository } from "../../repository/serviceDaysRepository";
import { ReservationRepository } from "../../repository/reservationRepository";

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