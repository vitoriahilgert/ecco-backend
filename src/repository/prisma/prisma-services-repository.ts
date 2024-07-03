import { prisma } from '../../lib/prisma'
import { Prisma } from '@prisma/client'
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
}