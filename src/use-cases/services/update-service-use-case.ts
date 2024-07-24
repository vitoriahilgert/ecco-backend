import { type Service } from "@prisma/client";
import { UpdateServiceDTO } from "../../dtos/service/service-dto";
import { ServiceRepository } from "../../repository/services-repository";
import { prisma } from "../../lib/prisma";
import { ServiceError } from "../errors/api-error";
import { Decimal } from "@prisma/client/runtime/library";
import { SubCategoryRepository } from "../../repository/subcategories-repository";
import { UUID } from "crypto";

export class UpdateServiceUseCase {
    constructor(private serviceRepository: ServiceRepository,
        private subCategoryRepository: SubCategoryRepository
    ) { }

    async execute(id: UUID, data: UpdateServiceDTO): Promise<Service> {
        const { fixedPrice, minPrice, maxPrice, subCategoryId } = data

        const service = await this.serviceRepository.findById(id)

        if (!service) {
            throw new ServiceError("Service does not exist.", 404)
        }

        if (subCategoryId !== undefined) {
            const subCategory = await this.subCategoryRepository.findById(subCategoryId)
            if (!subCategory) {
                throw new ServiceError("SubCategory does not exist.", 404)
            }
        }

        if (fixedPrice !== undefined) {
            if ((minPrice !== undefined || maxPrice !== undefined)) {
                throw new ServiceError("The price must be informed as a range OR as a fixed value, it cannot be both.", 400)
            }
            service.fixedPrice = new Decimal(fixedPrice)
            service.maxPrice = null
            service.minPrice = null
        } else if (maxPrice !== undefined || minPrice !== undefined) {
            service.fixedPrice = null
            if (maxPrice !== undefined && minPrice !== undefined) {
                service.maxPrice = new Decimal(maxPrice)
                service.minPrice = new Decimal(minPrice)
            } else {
                if (service.minPrice === null || service.maxPrice === null) {
                    throw new ServiceError("The full price range must be informed.", 400)
                }
                if (maxPrice !== undefined) {
                    service.maxPrice = new Decimal(maxPrice)
                } else if (minPrice !== undefined) {
                    service.minPrice = new Decimal(minPrice)
                }
            }
        }

        if (service.maxPrice !== null && service.minPrice !== null && service.maxPrice < service.minPrice) {
            throw new ServiceError("The minimium price must be smaller than the maximum price.", 400)
        }

        service.subCategoryId = subCategoryId ?? service.subCategoryId

        return await this.serviceRepository.update(service)
    }
}