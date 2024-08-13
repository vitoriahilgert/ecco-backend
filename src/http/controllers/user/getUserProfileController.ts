import { FastifyReply, FastifyRequest } from 'fastify'
import { PrismaUsersRepository } from '../../../repository/prisma/prismaUsersRepository'
import { GetUserProfileUseCase } from '../../../use-cases/users/getUserProfileUseCase'
import { AuthenticatedUser } from '../../../use-cases/reservation/utils/authenticatedUser'

export async function profile(request: FastifyRequest, reply: FastifyReply) {
  try {
    const userRepository = new PrismaUsersRepository()
    const getUserProfileUseCase = new GetUserProfileUseCase(userRepository)
    const loggedUserEmail = (request.user as AuthenticatedUser).sub
    const profile = await getUserProfileUseCase.execute(loggedUserEmail)
    reply.status(200).send(profile)
  } catch (err) {
    reply.status(401).send('Unauthorized')
  }
}
