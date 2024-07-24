import { FastifyReply, FastifyRequest } from 'fastify'
import { PrismaUsersRepository } from '../../../repository/prisma/prisma-users-repository'
import { GetUserProfileUseCase } from '../../../use-cases/users/get-user-profile'

export async function profile(request: FastifyRequest, reply: FastifyReply) {
  try {
    const userRepository = new PrismaUsersRepository()
    const getUserProfileUseCase = new GetUserProfileUseCase(userRepository)
    const profile = await getUserProfileUseCase.execute(request.user.sub)
    reply.status(200).send(profile)
  } catch (err) {
    reply.status(401).send('Unauthorized')
  }
}
