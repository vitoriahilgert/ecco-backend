import { FastifyReply, FastifyRequest } from 'fastify'
import { GetManyUserUseCase } from '../../../use-cases/users/getAllUsersUseCase'
import { PrismaUsersRepository } from '../../../repository/prisma/prismaUsersRepository'
import { UserError } from '../../../use-cases/errors/userErrors'

export async function userGet(request: FastifyRequest, response: FastifyReply) {
  try {
    const userRepository = new PrismaUsersRepository()
    const getManyUserUseCase = new GetManyUserUseCase(userRepository)
    const users = await getManyUserUseCase.execute()
    return response.status(200).send(users)
  } catch (error) {
    if (error instanceof UserError) {
      return response.status(error.status).send({ message: error.message })
    }
  }
}
