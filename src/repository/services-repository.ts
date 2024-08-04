import { Service } from '@prisma/client'
import { CreateServiceDTO, SearchServiceDTO } from '../dtos/service/service-dto'

export interface ServiceRepository {
    create(data: CreateServiceDTO): Promise<Service>
    remove(id: string): Promise<void>
    findById(id: string): Promise<Service | null>
    findAll(): Promise<Service[]>
    update(data: Service): Promise<Service>
    search(data: SearchServiceDTO): Promise<Service[]>
}