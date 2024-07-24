import { FastifyReply, FastifyRequest } from 'fastify'
import { PrismaUsersRepository } from '../../../repository/prisma/prisma-users-repository'
import { UserError } from '../../../use-cases/errors/user-errors'
import { GetUniqueUserUseCase } from '../../../use-cases/users/getUniqueUserUseCase'

export async function userGetUnique(
  request: FastifyRequest,
  response: FastifyReply,
) {
  const { email } = request.params as { email: string }
  try {
    const userRepository = new PrismaUsersRepository()
    const getUniqueUserUseCase = new GetUniqueUserUseCase(userRepository)
    const users = await getUniqueUserUseCase.execute(email)
    return response.status(200).send(users)
  } catch (error) {
    if (error instanceof UserError) {
      return response.status(error.status).send({ message: error.message })
    }
  }
}
