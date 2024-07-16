import { FastifyReply, FastifyRequest } from "fastify";
import { getServiceDayDTOSchema } from "../../../dtos/service/service-day-dto";
import { PrismaServiceDaysRepository } from "../../../repository/prisma/prisma-service-days-repository";
import { ServiceDayError } from "../../../use-cases/errors/api-error";
import { GetServiceDaysByServiceUseCase } from "../../../use-cases/service-days/get-service-days-by-service-use-case";

export async function getServiceDaysByService(request: FastifyRequest, reply: FastifyReply) {
    const data = getServiceDayDTOSchema.parse(request.params)
    try {
        const serviceDaysRepository = new PrismaServiceDaysRepository()
        const getServiceDaysByServiceUseCase = new GetServiceDaysByServiceUseCase(serviceDaysRepository)
        const serviceDays = await getServiceDaysByServiceUseCase.execute(data)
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