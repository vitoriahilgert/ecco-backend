import { FastifyRequest, FastifyReply } from 'fastify'
import { deleteServiceDTOSchema } from '../../../dtos/service/service-dto'
import { PrismaServicesRepository } from '../../../repository/prisma/prisma-services-repository'
import { ServiceError } from '../../../use-cases/errors/service-error'
import { DeleteServiceUseCase } from '../../../use-cases/services/delete-service-use-case'

export async function deleteService(request: FastifyRequest, reply: FastifyReply) {
    const deleteBodySchema = deleteServiceDTOSchema.parse(request.body)
    try {
        const servicesRepository = new PrismaServicesRepository()
        const deleteServiceUseCase = new DeleteServiceUseCase(servicesRepository)
        await deleteServiceUseCase.execute(deleteBodySchema)
        return reply.status(204).send()
    } catch (error) {
        if (error instanceof ServiceError) {
            reply.status(error.status).send({
                message: error.message
            })
        }
    }
}