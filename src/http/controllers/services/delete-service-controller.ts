import { FastifyRequest, FastifyReply } from 'fastify'
import { getServiceDTOSchema } from '../../../dtos/service/service-dto'
import { PrismaServicesRepository } from '../../../repository/prisma/prisma-services-repository'
import { ServiceError } from '../../../use-cases/errors/api-error'
import { DeleteServiceUseCase } from '../../../use-cases/services/delete-service-use-case'
import { PrismaServiceDaysRepository } from '../../../repository/prisma/prisma-service-days-repository'
import { PrismaReservationRepository } from '../../../repository/prisma/prisma-reservation-repository'

export async function deleteService(request: FastifyRequest, reply: FastifyReply) {
    const data = getServiceDTOSchema.parse(request.params)
    try {
        const servicesRepository = new PrismaServicesRepository()
        const serviceDaysRepository = new PrismaServiceDaysRepository()
        const reservationsRepository = new PrismaReservationRepository()
        const deleteServiceUseCase = new DeleteServiceUseCase(servicesRepository, serviceDaysRepository, reservationsRepository)
        await deleteServiceUseCase.execute(data)
        return reply.status(204).send()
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