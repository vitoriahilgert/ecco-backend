import { FastifyRequest, FastifyReply } from 'fastify'
import { updateServiceDTOSchema } from '../../../dtos/service/service-dto'
import { PrismaServicesRepository } from '../../../repository/prisma/prisma-services-repository'
import { ServiceError } from '../../../use-cases/errors/service-error'
import { UpdateServiceUseCase } from '../../../use-cases/services/update-service-use-case'

export async function updateService(request: FastifyRequest, reply: FastifyReply) {
    const data = updateServiceDTOSchema.parse(request.body)
    try {
        const servicesRepository = new PrismaServicesRepository()
        const updateServiceUseCase = new UpdateServiceUseCase(servicesRepository)
        await updateServiceUseCase.execute(data)
        return reply.status(200).send()

    } catch (error) {
        if (error instanceof ServiceError) {
            reply.status(error.status).send({
                message: error.message
            })
        }
    }
}