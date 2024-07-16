import { FastifyRequest, FastifyReply } from 'fastify'
import { PrismaUsersRepository } from '../../../repository/prisma/prisma-users-repository'
import { UserError } from '../../../use-cases/errors/user-errors'
import { UpdateUserUseCase } from '../../../use-cases/users/updateUserUseCase'
import { UpdateDTOSchema } from '../../../dtos/user/update-dto'

export async function userUpdate(
  request: FastifyRequest,
  response: FastifyReply,
) {
  const { email } = request.params as { email: string }
  const registerBodySchema = UpdateDTOSchema.parse(request.body)
  console.log(email, registerBodySchema)

  try {
    const userRepository = new PrismaUsersRepository()
    const updateUserUseCase = new UpdateUserUseCase(userRepository)
    await updateUserUseCase.execute(email, registerBodySchema)
  } catch (error) {
    if (error instanceof UserError) {
      return response.status(error.status).send({ message: error.message })
    }
  }
  return response.status(204).send('Update User Success!')
}
