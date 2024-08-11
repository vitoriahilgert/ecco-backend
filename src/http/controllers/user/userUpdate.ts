import { FastifyRequest, FastifyReply } from 'fastify'
import { PrismaUsersRepository } from '../../../repository/prisma/prisma-users-repository'
import { UserError } from '../../../use-cases/errors/user-errors'
import { UpdateUserUseCase } from '../../../use-cases/users/updateUserUseCase'
import { UpdateDTOSchema } from '../../../dtos/user/update-dto'
import { AuthenticatedUser } from '../../../use-cases/reservation/utils/authenticatedUser'

export async function userUpdate(request: FastifyRequest, response: FastifyReply,) {
  const loggedUserEmail = (request.user as AuthenticatedUser).sub
  const registerBodySchema = UpdateDTOSchema.parse(request.body)

  try {
    const userRepository = new PrismaUsersRepository()
    const updateUserUseCase = new UpdateUserUseCase(userRepository)
    await updateUserUseCase.execute(loggedUserEmail, registerBodySchema)
  } catch (error) {
    if (error instanceof UserError) {
      return response.status(error.status).send({ message: error.message })
    }
  }
  return response.status(204).send('Update User Success!')
}
