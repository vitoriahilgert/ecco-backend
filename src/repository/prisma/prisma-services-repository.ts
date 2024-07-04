import { prisma } from '../../lib/prisma'
import { Prisma, Service } from '@prisma/client'
import { ServiceRepository } from '../services-repository'

export class PrismaServicesRepository implements ServiceRepository {
    async create(data: Prisma.ServiceCreateInput) {
        const service = await prisma.service.create({
            data
        })
        return service
    }
    async remove(id: string): Promise<void> {
        await prisma.service.delete({
            where: { id }
        })
    }
    async findById(id: string): Promise<Service | null> {
        const service = await prisma.service.findUnique({
            where: { id }
        })
        return service
    }
    async findAll(): Promise<Service[]> {
        const services = await prisma.service.findMany()
        return services
    }
}