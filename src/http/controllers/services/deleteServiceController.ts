import { FastifyRequest, FastifyReply } from 'fastify'
import { getServiceDTOSchema } from '../../../dtos/service/serviceDTO'
import { PrismaServicesRepository } from '../../../repository/prisma/prismaServicesRepository'
import { ServiceError } from '../../../use-cases/errors/apiError'
import { DeleteServiceUseCase } from '../../../use-cases/services/deleteServiceUseCase'
import { PrismaServiceDaysRepository } from '../../../repository/prisma/prismaServiceDaysRepository'
import { PrismaReservationRepository } from '../../../repository/prisma/prismaReservationRepository'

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