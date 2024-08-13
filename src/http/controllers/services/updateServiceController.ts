import { FastifyRequest, FastifyReply } from 'fastify'
import { updateServiceDTOSchema } from '../../../dtos/service/serviceDTO'
import { PrismaServicesRepository } from '../../../repository/prisma/prismaServicesRepository'
import { ServiceError } from '../../../use-cases/errors/apiError'
import { UpdateServiceUseCase } from '../../../use-cases/services/updateServiceUseCase'
import { PrismaSubCategoryRepository } from '../../../repository/prisma/prismaSubCategoriesRepository'
import { UUID } from 'crypto'

export async function updateService(request: FastifyRequest, reply: FastifyReply) {
    const { id } = request.params as { id: UUID }
    const data = updateServiceDTOSchema.parse(request.body)
    try {
        const servicesRepository = new PrismaServicesRepository()
        const subCategoriesRepository = new PrismaSubCategoryRepository()
        const updateServiceUseCase = new UpdateServiceUseCase(servicesRepository, subCategoriesRepository)
        const service = await updateServiceUseCase.execute(id, data)
        return reply.status(200).send(service)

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