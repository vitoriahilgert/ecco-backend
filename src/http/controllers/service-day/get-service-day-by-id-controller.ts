import { FastifyReply, FastifyRequest } from "fastify"
import { getServiceDayDTOSchema } from "../../../dtos/service/service-day-dto"
import { PrismaServiceDaysRepository } from "../../../repository/prisma/prisma-service-days-repository"
import { ServiceDayError } from "../../../use-cases/errors/api-error"
import { GetServiceDayByIdUseCase } from "../../../use-cases/service-days/get-service-day-by-id-use-case"

export async function getServiceDayById(request: FastifyRequest, reply: FastifyReply) {
    const data = getServiceDayDTOSchema.parse(request.params)
    try {
        const serviceDaysRepository = new PrismaServiceDaysRepository()
        const getServiceDayByIdUseCase = new GetServiceDayByIdUseCase(serviceDaysRepository)
        const serviceDayReturned = await getServiceDayByIdUseCase.execute(data)
        return reply.status(200).send(serviceDayReturned)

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