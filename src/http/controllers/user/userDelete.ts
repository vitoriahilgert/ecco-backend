import { FastifyRequest, FastifyReply } from 'fastify'
import { PrismaUsersRepository } from '../../../repository/prisma/prisma-users-repository'
import { DeleteUserUseCase } from '../../../use-cases/users/delete-usercase'
import { UserError } from '../../../use-cases/errors/user-errors'

export async function userDelete(
  request: FastifyRequest,
  response: FastifyReply,
) {
  const { email } = request.params as { email: string }

  try {
    const userRepository = new PrismaUsersRepository()
    const createUserUseCase = new DeleteUserUseCase(userRepository)
    await createUserUseCase.execute(email)
    return response.status(204).send({ message: 'User deleted with success' })
  } catch (error) {
    if (error instanceof UserError) {
      return response.status(error.status).send({ message: error.message })
    }
  }
  return response.status(400).send({ message: 'Bad Request' })
}
