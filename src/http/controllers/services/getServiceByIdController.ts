import { FastifyRequest, FastifyReply } from 'fastify'
import { getServiceDTOSchema } from '../../../dtos/service/serviceDTO'
import { PrismaServicesRepository } from '../../../repository/prisma/prismaServicesRepository'
import { ServiceError } from '../../../use-cases/errors/apiError'
import { GetServiceByIdUseCase } from '../../../use-cases/services/getServiceByIdUseCase'

export async function getServiceById(request: FastifyRequest, reply: FastifyReply) {
    const data = getServiceDTOSchema.parse(request.params)
    try {
        const servicesRepository = new PrismaServicesRepository()
        const getServiceByIdUseCase = new GetServiceByIdUseCase(servicesRepository)
        const serviceReturned = await getServiceByIdUseCase.execute(data)
        return reply.status(200).send(serviceReturned)

    } catch (error) {
        if (error instanceof ServiceError) {
            reply.status(error.status).send({
                message: error.message
            })
        }
        return reply.status(500).send({
            message: error
        })
    }
}