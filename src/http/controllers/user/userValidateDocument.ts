import { FastifyReply, FastifyRequest } from 'fastify'
import { validateDocumentDTOSchema } from '../../../dtos/user/validate-document-dto'
import { PrismaUsersRepository } from '../../../repository/prisma/prisma-users-repository'
import { ValidateDocumentUseCase } from '../../../use-cases/users/validateDocumentUseCase'
import { UserError } from '../../../use-cases/errors/user-errors'
import { AuthenticatedUser } from '../../../use-cases/reservation/utils/authenticatedUser'

export async function userValidateDocument(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  const loggedUserEmail = (request.user as AuthenticatedUser).sub
  const data = validateDocumentDTOSchema.parse(request.body)

  try {
    const usersRepository = new PrismaUsersRepository()
    const validateDocumentUseCase = new ValidateDocumentUseCase(usersRepository)
    await validateDocumentUseCase.update(loggedUserEmail, data)
  } catch (error) {
    if (error instanceof UserError) {
      return reply.status(error.status).send({ message: error.message })
    }
  }
  return reply.status(200).send({ message: 'Document validated successfully' })
}
