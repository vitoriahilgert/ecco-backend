import { FastifyReply, FastifyRequest } from "fastify";
import { createServiceDaysDTOSchema } from "../../../dtos/service-day-dto";
import { PrismaServiceDaysRepository } from "../../../repository/prisma/prisma-service-days-repository";
import { CreateServiceDaysUseCase } from "../../../use-cases/service-days/create-service-days-use-case";
import { ServiceDayError } from "../../../use-cases/errors/api-error";

export async function createServiceDay(request: FastifyRequest, reply: FastifyReply) {
    const data = createServiceDaysDTOSchema.parse(request.body)
    try {
        const serviceDaysRepository = new PrismaServiceDaysRepository()
        const createServiceDayUseCase = new CreateServiceDaysUseCase(serviceDaysRepository)
        const serviceDays = await createServiceDayUseCase.execute(data)
        return reply.status(201).send(serviceDays)
    } catch (error) {
        if (error instanceof ServiceDayError) {
            reply.status(error.status).send({
                message: error.message
            })
        }
    }
}