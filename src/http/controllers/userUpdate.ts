import { FastifyRequest, FastifyReply } from 'fastify'
import { PrismaUsersRepository } from '../../repostiories/prisma/prisma-users-repository'
import { UserError } from '../../use-cases/errors/user-errors'
import { UpdateUserUseCase } from '../../use-cases/users/updateUserUseCase'
import { createUserDTOSchema } from '../../dtos/user/user-dto'

export async function userUpdate(
  request: FastifyRequest,
  response: FastifyReply,
) {
  const { email } = request.params as { email: string }
  try {
    const registerBodySchema = createUserDTOSchema.parse(request.body)
  } catch (e) {
    console.log(e)
  }
  console.log('aqui')

  try {
    const userRepository = new PrismaUsersRepository()
    const updateUserUseCase = new UpdateUserUseCase(userRepository)
    await updateUserUseCase.execute(email, registerBodySchema)
  } catch (error) {
    if (error instanceof UserError) {
      return response.status(error.status).send({ message: error.message })
    }
  }
  return response.status(204).send()
}
