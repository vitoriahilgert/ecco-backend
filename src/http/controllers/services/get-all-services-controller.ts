import { FastifyRequest, FastifyReply } from 'fastify'
import { PrismaServicesRepository } from '../../../repository/prisma/prisma-services-repository'
import { GetAllServicesUseCase } from '../../../use-cases/services/get-all-services-use-case'

export async function getAllServices(request: FastifyRequest, reply: FastifyReply) {
    const servicesRepository = new PrismaServicesRepository()
    const getAllServicesUseCase = new GetAllServicesUseCase(servicesRepository)
    const services = await getAllServicesUseCase.execute()
    return reply.status(200).send(services)
}