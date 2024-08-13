import { FastifyReply, FastifyRequest } from 'fastify'
import { createServiceDaysDTOSchema } from '../../../dtos/service/serviceDayDTO'
import { PrismaServiceDaysRepository } from '../../../repository/prisma/prismaServiceDaysRepository'
import { CreateServiceDaysUseCase } from '../../../use-cases/service-days/createServiceDaysUseCase'
import { ServiceDayError } from '../../../use-cases/errors/apiError'
import { PrismaServicesRepository } from '../../../repository/prisma/prismaServicesRepository'

export async function createServiceDay(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  const data = createServiceDaysDTOSchema.parse(request.body)
  try {
    const serviceDaysRepository = new PrismaServiceDaysRepository()
    const servicesRepository = new PrismaServicesRepository()
    const createServiceDayUseCase = new CreateServiceDaysUseCase(
      serviceDaysRepository,
      servicesRepository,
    )
    const serviceDays = await createServiceDayUseCase.execute(data)
    return reply.status(201).send(serviceDays)
  } catch (error) {
    if (error instanceof ServiceDayError) {
      reply.status(error.status).send({
        message: error.message,
      })
    }
    return reply.status(500).send({
      message: 'Internal server error',
    })
  }
}
