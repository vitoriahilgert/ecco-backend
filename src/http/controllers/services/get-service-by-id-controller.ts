import { FastifyRequest, FastifyReply } from 'fastify'
import { createServiceDTOSchema, getServiceDTOSchema } from '../../../dtos/service/service-dto'
import { CreateServiceUseCase } from '../../../use-cases/services/create-service-use-case'
import { PrismaServicesRepository } from '../../../repository/prisma/prisma-services-repository'
import { ServiceError } from '../../../use-cases/errors/service-error'
import { GetServiceByIdUseCase } from '../../../use-cases/services/get-service-by-id-use-case'

export async function getServiceById(request: FastifyRequest, reply: FastifyReply) {
    const getBodySchema = getServiceDTOSchema.parse(request.body)
    try {
        const servicesRepository = new PrismaServicesRepository()
        const getServiceByIdUseCase = new GetServiceByIdUseCase(servicesRepository)
        await getServiceByIdUseCase.execute(getBodySchema)
        return reply.status(201).send()

    } catch (error) {
        if (error instanceof ServiceError) {
            reply.status(error.status).send({
                message: error.message
            })
        }
    }
}