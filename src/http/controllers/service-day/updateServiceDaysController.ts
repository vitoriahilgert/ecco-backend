import { FastifyReply, FastifyRequest } from "fastify"
import { updateServiceDaysDTOSchema } from "../../../dtos/service/serviceDayDTO"
import { PrismaServiceDaysRepository } from "../../../repository/prisma/prismaServiceDaysRepository"
import { UpdateServiceDaysUseCase } from "../../../use-cases/service-days/updateServiceDaysUseCase"
import { ServiceDayError } from "../../../use-cases/errors/apiError"
import { PrismaServicesRepository } from "../../../repository/prisma/prismaServicesRepository"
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