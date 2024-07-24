import { prisma } from '../../lib/prisma'
import { Service, ServiceDay } from '@prisma/client'
import { ServiceRepository } from '../services-repository'
import { CreateServiceDTO } from '../../dtos/service/service-dto'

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
}
