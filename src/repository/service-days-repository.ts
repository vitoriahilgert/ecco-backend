import { Prisma, ServiceDay } from '@prisma/client'
import { CreateServiceDaysDTO, UpdateServiceDaysDTO } from '../dtos/service-day-dto'

export interface ServiceDayRepository {
    createByService(data: CreateServiceDaysDTO[]): Promise<ServiceDay[]>
    removeByService(serviceId: string): Promise<void>
    findById(id: string): Promise<ServiceDay | null>
    findByService(id: string): Promise<ServiceDay[]>
    updateByService(data: UpdateServiceDaysDTO[]): Promise<ServiceDay[]>

}