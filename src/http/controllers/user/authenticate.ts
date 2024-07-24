import { FastifyRequest, FastifyReply } from 'fastify'
import { PrismaUsersRepository } from '../../../repository/prisma/prisma-users-repository'
import { InvalidCredentialsError } from '../../../use-cases/errors/user-errors'
import { AuthenticateUserUseCase } from '../../../use-cases/users/authenticate'
import { createAuthenticateDTOSchema } from '../../../dtos/user/authenticate-dto'

export async function authenticate(
  request: FastifyRequest,
  response: FastifyReply,
) {
  const authenticateBodySchema = createAuthenticateDTOSchema.parse(request.body)

  try {
    const authenticateRepository = new PrismaUsersRepository()
    const authenticateUserUseCase = new AuthenticateUserUseCase(
      authenticateRepository,
    )
    const authenticate = await authenticateUserUseCase.execute(
      authenticateBodySchema,
    )
    return response.status(200).send({ authenticate })
  } catch (error) {
    if (error instanceof InvalidCredentialsError) {
      return response.status(400).send({ message: 'Invalid credentials' })
    }
  }
}
