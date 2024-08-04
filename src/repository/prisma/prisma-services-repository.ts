import { prisma } from '../../lib/prisma'
import { Service, ServiceDay } from '@prisma/client'
import { ServiceRepository } from '../services-repository'
import { CreateServiceDTO, SearchServiceDTO } from '../../dtos/service/service-dto'
import { PrismaCategoryRepository } from './prisma-category-repository'
import { PrismaSubCategoryRepository } from './prisma-subcategories-repository'

export interface ServiceWithRelations extends Service {
    serviceDays: ServiceDay[]
}

export class PrismaServicesRepository implements ServiceRepository {
    async create(data: CreateServiceDTO) {
        const service = await prisma.service.create({
            data,
        })
        return service
    }

    async remove(id: string): Promise<void> {
        await prisma.service.delete({
            where: { id },
        })
    }

    async findById(id: string): Promise<Service | null> {
        const service = await prisma.service.findUnique({
            where: { id },
            include: {
                serviceDays: true,
            },
        })
        return service as ServiceWithRelations | null
    }

    async findAll(): Promise<Service[]> {
        const services = await prisma.service.findMany()
        return services
    }

    async update(data: Service): Promise<Service> {
        return await prisma.service.update({
            where: { id: data.id },
            data: {
                fixedPrice: data.fixedPrice,
                minPrice: data.minPrice,
                maxPrice: data.maxPrice,
                subCategoryId: data.subCategoryId,
            },
        })
    }

    async search(data: SearchServiceDTO): Promise<Service[]> {
        const subCategoriesRepository = new PrismaSubCategoryRepository()
        const subCategories = await subCategoriesRepository.findAllByCategory(data.categoryId)


        return await prisma.service.findMany({
            where: {
                subCategoryId: data.subCategoryId ?? { in: subCategories.map(subCategory => subCategory.id) },
                serviceDays: {
                    some: {
                        date: {
                            gte: data.startingDate,
                            lte: data.endDate
                        }

                    }
                }
            }
        }) as ServiceWithRelations[]
    }
}
