import { FastifyRequest, FastifyReply } from 'fastify'
import { getServiceDTOSchema } from '../../../dtos/service/service-dto'
import { PrismaServicesRepository } from '../../../repository/prisma/prisma-services-repository'
import { ServiceError } from '../../../use-cases/errors/api-error'
import { GetServiceByIdUseCase } from '../../../use-cases/services/get-service-by-id-use-case'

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
            message: "Internal server error"
        })
    }
}