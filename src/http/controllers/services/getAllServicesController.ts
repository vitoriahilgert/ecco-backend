import { FastifyRequest, FastifyReply } from 'fastify'
import { PrismaServicesRepository } from '../../../repository/prisma/prismaServicesRepository'
import { GetAllServicesUseCase } from '../../../use-cases/services/getAllServicesUseCase'

export async function getAllServices(request: FastifyRequest, reply: FastifyReply) {
    const servicesRepository = new PrismaServicesRepository()
    const getAllServicesUseCase = new GetAllServicesUseCase(servicesRepository)
    const services = await getAllServicesUseCase.execute()
    return reply.status(200).send(services)
}