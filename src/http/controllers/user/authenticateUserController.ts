import { FastifyRequest, FastifyReply } from 'fastify'
import { PrismaUsersRepository } from '../../../repository/prisma/prismaUsersRepository'
import { InvalidCredentialsError } from '../../../use-cases/errors/userErrors'
import { AuthenticateUserUseCase } from '../../../use-cases/users/authenticateUserUseCase'
import { createAuthenticateDTOSchema } from '../../../dtos/user/authenticateDTO'

export async function authenticate(
  request: FastifyRequest,
  response: FastifyReply,
) {
  const authenticateBodySchema = createAuthenticateDTOSchema.parse(request.body)

  try {
    const authenticateRepository = new PrismaUsersRepository()
    const authenticateUserUseCase = new AuthenticateUserUseCase(authenticateRepository)
    const token = await authenticateUserUseCase.execute(authenticateBodySchema)
    return response.status(200).send(token)
  } catch (error) {
    if (error instanceof InvalidCredentialsError) {
      return response.status(400).send({ message: 'Invalid credentials' })
    }
  }
}
