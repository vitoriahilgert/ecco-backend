import { Prisma, Service } from '@prisma/client'

export interface ServiceRepository {
    create(data: Prisma.ServiceCreateInput): Promise<Service>
}