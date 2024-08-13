import { FastifyRequest, FastifyReply } from 'fastify'
import { CreateServiceDTO, createServiceDTOSchema } from '../../../dtos/service/serviceDTO'
import { CreateServiceUseCase } from '../../../use-cases/services/createServiceUseCase'
import { PrismaServicesRepository } from '../../../repository/prisma/prismaServicesRepository'
import { ServiceError } from '../../../use-cases/errors/apiError'
import { PrismaSubCategoryRepository } from '../../../repository/prisma/prismaSubCategoriesRepository'
import { PrismaUsersRepository } from '../../../repository/prisma/prismaUsersRepository'
import { AuthenticatedUser } from '../../../use-cases/reservation/utils/authenticatedUser'

export async function createService(request: FastifyRequest, reply: FastifyReply) {
  try {
    const requestBody = {
      ...request.body as Omit<CreateServiceDTO, 'userEmail'>,
      userEmail: (request.user as AuthenticatedUser).sub,
    }
    const data = createServiceDTOSchema.parse(requestBody)
    const servicesRepository = new PrismaServicesRepository()
    const usersRepository = new PrismaUsersRepository()
    const subCategoriesRepository = new PrismaSubCategoryRepository()
    const createServiceUseCase = new CreateServiceUseCase(servicesRepository, subCategoriesRepository, usersRepository)
    const service = await createServiceUseCase.execute(data)
    return reply.status(201).send(service)

  } catch (error) {
    if (error instanceof ServiceError) {
      reply.status(error.status).send({
        message: error.message
      })
    }
    return reply.status(500).send({
      message: error
    })
  }
}