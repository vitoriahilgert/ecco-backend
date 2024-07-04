import { FastifyRequest, FastifyReply } from 'fastify'
import { getServiceDTOSchema } from '../../../dtos/service/service-dto'
import { PrismaServicesRepository } from '../../../repository/prisma/prisma-services-repository'
import { ServiceError } from '../../../use-cases/errors/service-error'
import { GetServiceByIdUseCase } from '../../../use-cases/services/get-service-by-id-use-case'
import { GetAllServicesUseCase } from '../../../use-cases/services/get-all-services-use-case'

export async function getAllServices(request: FastifyRequest, reply: FastifyReply) {
    const servicesRepository = new PrismaServicesRepository()
    const getAllServicesUseCase = new GetAllServicesUseCase(servicesRepository)
    const services = await getAllServicesUseCase.execute()
    return reply.status(200).send(services)
}