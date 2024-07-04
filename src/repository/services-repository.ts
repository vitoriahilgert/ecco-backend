import { Prisma, Service } from '@prisma/client'
import { CreateServiceDTO, UpdateServiceDTO } from '../dtos/service/service-dto'

export interface ServiceRepository {
    create(data: CreateServiceDTO): Promise<Service>
    remove(id: string): Promise<void>
    findById(id: string): Promise<Service | null>
    findAll(): Promise<Service[]>
    update(currentService: Service, updatedData: Partial<UpdateServiceDTO>): Promise<Service>
}