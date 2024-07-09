import { type Service } from "@prisma/client";
import { UpdateServiceDTO } from "../../dtos/service-dto";
import { ServiceRepository } from "../../repository/services-repository";
import { prisma } from "../../lib/prisma";
import { ServiceError } from "../errors/api-error";
import { Decimal } from "@prisma/client/runtime/library";

export class UpdateServiceUseCase {
    constructor(private serviceRepository: ServiceRepository) { }

    async execute(data: UpdateServiceDTO): Promise<Service> {
        const { id, fixedPrice, minPrice, maxPrice, subCategoryId } = data

        const service = await this.serviceRepository.findById(id)

        if (!service) {
            throw new ServiceError("Service does not exist.", 404)
        }

        if (subCategoryId !== undefined) {
            const subCategory = await prisma.subCategory.findUnique({
                where: { id: subCategoryId }
            })
            if (!subCategory) {
                throw new ServiceError("SubCategory does not exist.", 404)
            }
        }

        if ((fixedPrice !== undefined && fixedPrice < 0) ||
            (minPrice !== undefined && minPrice < 0) ||
            (maxPrice !== undefined && maxPrice < 0)) {
            throw new ServiceError("Prices cannot be less than 0.", 409)
        }

        if (fixedPrice !== undefined) {
            if ((minPrice !== undefined || maxPrice !== undefined)) {
                throw new ServiceError("The price must be informed as a range OR as a fixed value, it cannot be both.", 409)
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
                    throw new ServiceError("The full price range must be informed.", 409)
                }
                if (maxPrice !== undefined) {
                    service.maxPrice = new Decimal(maxPrice)
                } else if (minPrice !== undefined) {
                    service.minPrice = new Decimal(minPrice)
                }
            }
        }

        if (service.maxPrice !== null && service.minPrice !== null && service.maxPrice < service.minPrice) {
            throw new ServiceError("The minimium price must be smaller than the maximum price.", 409)
        }

        service.subCategoryId = subCategoryId ?? service.subCategoryId

        return await this.serviceRepository.update(service)
    }
}

/*

} else if (maxPrice !== undefined && minPrice !== undefined) {
            service.fixedPrice = null
            service.maxPrice = new Decimal(maxPrice)
            service.minPrice = new Decimal(minPrice)
        } else if (maxPrice !== undefined) {
            if (service.minPrice !== null) {
                
            }
        }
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

        if (!service) {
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

        if ((fixedPrice !== undefined && fixedPrice < 0) ||
            (minPrice !== undefined && minPrice < 0) ||
            (maxPrice !== undefined && maxPrice < 0)) {
            throw new ServiceError("Prices cannot be less than 0.", 409)
        }

        if (fixedPrice !== undefined && (minPrice !== undefined || maxPrice !== undefined)) {
            throw new ServiceError("The price must be informed as a range OR as a fixed value, it cannot be both.", 409)
        }

        if (service.fixedPrice !== null) {
            // Garantir que minPrice e maxPrice sejam fornecidos juntos
            if ((minPrice !== undefined && maxPrice === undefined) ||
                (minPrice === undefined && maxPrice !== undefined)) {
                throw new ServiceError("Both minPrice and maxPrice must be provided together.", 409)
            }
        } else {
            // Validar apenas um dos valores de minPrice ou maxPrice
            if (minPrice !== undefined && maxPrice !== undefined && minPrice > maxPrice) {
                throw new ServiceError("The minimum price cannot be greater than the maximum price.", 409)
            }
        }

        const updatedService: Partial<UpdateServiceDTO> = { ...data }
        
        // Ensure subCategoryId is set if not provided
        updatedService.subCategoryId = subCategoryId ?? service.subCategoryId

        if (fixedPrice !== undefined) {
            updatedService.minPrice = null
            updatedService.maxPrice = null
        } else if (minPrice !== undefined && maxPrice !== undefined) {
            updatedService.fixedPrice = null
        } else {
            // Preserve existing values if not updating fixedPrice or price range
            updatedService.fixedPrice = service.fixedPrice
            updatedService.minPrice = minPrice ?? service.minPrice
            updatedService.maxPrice = maxPrice ?? service.maxPrice

            // Ensure at least one price type is set
            if (updatedService.fixedPrice === null &&
                (updatedService.minPrice === null || updatedService.maxPrice === null)) {
                throw new ServiceError("A fixed price or both minPrice and maxPrice must be provided.", 409)
            }
        }

        return await this.servicesRepository.update(service, updatedService)
    }
}
*/