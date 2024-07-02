import { FastifyRequest, FastifyReply } from 'fastify'
import { createServiceDTOSchema } from '../../../dtos/service/service-dto'
import { CreateServiceUseCase } from '../../../use-cases/services/create-service-use-case'
import { PrismaServicesRepository } from '../../../repository/prisma/prisma-services-repository'
import { ServiceError } from '../../../use-cases/errors/service-error'

export async function createService(request: FastifyRequest, reply: FastifyReply) {
  const createBodySchema = createServiceDTOSchema.parse(request.body)
  try {
    const servicesRepository = new PrismaServicesRepository()
    const createServiceUseCase = new CreateServiceUseCase(servicesRepository)
    await createServiceUseCase.execute(createBodySchema)
    return reply.status(201).send()

  } catch (error) {
    if (error instanceof ServiceError) {
      reply.status(error.status).send({
        message: error.message
      })
    }
  }
}