import { FastifyReply, FastifyRequest } from "fastify"
import { updateServiceDaysDTOSchema } from "../../../dtos/service-day-dto"
import { PrismaServiceDaysRepository } from "../../../repository/prisma/prisma-service-days-repository"
import { UpdateServiceDaysUseCase } from "../../../use-cases/service-days/update-service-days"
import { ServiceDayError } from "../../../use-cases/errors/api-error"

export async function updateServiceDay(request: FastifyRequest, reply: FastifyReply) {
    const data = updateServiceDaysDTOSchema.parse(request.body)
    try {
        const serviceDaysRepository = new PrismaServiceDaysRepository()
        const updateServiceDaysUseCase = new UpdateServiceDaysUseCase(serviceDaysRepository)
        const serviceDays = await updateServiceDaysUseCase.execute(data)
        return reply.status(201).send(serviceDays)
    } catch (error) {
        if (error instanceof ServiceDayError) {
            reply.status(error.status).send({
                message: error.message
            })
        }
    }
}