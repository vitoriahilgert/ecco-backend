import { type Service } from "@prisma/client";
import { UpdateServiceDTO } from "../../dtos/service/service-dto";
import { ServiceRepository } from "../../repository/services-repository";
import { prisma } from "../../lib/prisma";
import { ServiceError } from "../errors/service-error";

export class UpdateServiceUseCase {
    constructor(private servicesRepository: ServiceRepository) { }

    async execute(data: UpdateServiceDTO): Promise<Service> {
        const {
            id,
            fixedPrice,
            minPrice,
            maxPrice,
            subCategoryId
        } = data

        const service = await this.servicesRepository.findById(id)

        if (service === null) {
            throw new ServiceError("Service does not exist.", 404)
        }


        if (subCategoryId !== undefined) {
            const subCategoryExists = await prisma.subCategory.findUnique({
                where: { id: subCategoryId }
            })

            if (!subCategoryExists) {
                throw new ServiceError("SubCategory does not exist.", 404)
            }
        }

        const updatedService: Partial<UpdateServiceDTO> = { ...data }
        updatedService.subCategoryId = subCategoryId ?? service.subCategoryId

        if ((minPrice !== null && maxPrice != null) && (minPrice !== undefined && maxPrice !== undefined)) {
            if (minPrice > maxPrice) {
                throw new ServiceError("The minimium price cannot be bigger than the maximum price.", 409)
            }
            updatedService.fixedPrice = null
        }

        if (fixedPrice !== undefined) {
            if (minPrice !== undefined || maxPrice !== undefined) {
                throw new ServiceError("The price must be informed in a range OR in a fixed value, it cannot be both.", 409)
            }
            updatedService.maxPrice = null
            updatedService.minPrice = null
        }

        return await this.servicesRepository.update(service, updatedService)
    }
}