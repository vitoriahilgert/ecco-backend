import { FastifyReply, FastifyRequest } from "fastify"
import { updateServiceDaysDTOSchema } from "../../../dtos/service/service-day-dto"
import { PrismaServiceDaysRepository } from "../../../repository/prisma/prisma-service-days-repository"
import { UpdateServiceDaysUseCase } from "../../../use-cases/service-days/update-service-days-use-case"
import { ServiceDayError } from "../../../use-cases/errors/api-error"
import { PrismaServicesRepository } from "../../../repository/prisma/prisma-services-repository"
import { UUID } from "crypto"

export async function updateServiceDay(request: FastifyRequest, reply: FastifyReply) {
    const { serviceId } = request.params as { serviceId: UUID }
    const data = updateServiceDaysDTOSchema.parse(request.body)
    try {
        const serviceDaysRepository = new PrismaServiceDaysRepository()
        const servicesRepository = new PrismaServicesRepository
        const updateServiceDaysUseCase = new UpdateServiceDaysUseCase(serviceDaysRepository, servicesRepository)
        const serviceDays = await updateServiceDaysUseCase.execute(serviceId, data)
        return reply.status(201).send(serviceDays)
    } catch (error) {
        if (error instanceof ServiceDayError) {
            reply.status(error.status).send({
                message: error.message
            })
        }
        return reply.status(500).send({
            message: "Internal server error"
        })
    }
}