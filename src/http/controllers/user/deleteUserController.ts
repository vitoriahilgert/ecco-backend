import { FastifyRequest, FastifyReply } from 'fastify'
import { PrismaUsersRepository } from '../../../repository/prisma/prismaUsersRepository'
import { DeleteUserUseCase } from '../../../use-cases/users/deleteUserUseCase'
import { UserError } from '../../../use-cases/errors/userErrors'
import { AuthenticatedUser } from '../../../use-cases/reservation/utils/authenticatedUser'

export async function userDelete(
  request: FastifyRequest,
  response: FastifyReply,
) {
  try {
    const loggedUserEmail = (request.user as AuthenticatedUser).sub
    const userRepository = new PrismaUsersRepository()
    const createUserUseCase = new DeleteUserUseCase(userRepository)
    await createUserUseCase.execute(loggedUserEmail)
    return response.status(204).send({ message: 'User deleted with success' })
  } catch (error) {
    if (error instanceof UserError) {
      return response.status(error.status).send({ message: error.message })
    }
  }
  return response.status(400).send({ message: 'Bad Request' })
}
