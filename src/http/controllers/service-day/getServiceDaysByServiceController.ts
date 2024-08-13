import { FastifyReply, FastifyRequest } from "fastify";
import { getServiceDayDTOSchema } from "../../../dtos/service/serviceDayDTO";
import { PrismaServiceDaysRepository } from "../../../repository/prisma/prismaServiceDaysRepository";
import { ServiceDayError } from "../../../use-cases/errors/apiError";
import { GetServiceDaysByServiceUseCase } from "../../../use-cases/service-days/getServiceDaysByServiceUseCase";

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