import { Prisma, Service } from '@prisma/client'

export interface ServiceRepository {
    create(data: Prisma.ServiceCreateInput): Promise<Service>
    remove: (id: string) => Promise<void>
    findById: (id: string) => Promise<Service | null>
    findAll: () => Promise<Service[]>
}