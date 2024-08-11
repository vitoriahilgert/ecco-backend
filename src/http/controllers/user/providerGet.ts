import { FastifyReply, FastifyRequest } from 'fastify'
import { PrismaUsersRepository } from '../../../repository/prisma/prisma-users-repository'
import { UserError } from '../../../use-cases/errors/user-errors'
import { GetUniqueUserUseCase } from '../../../use-cases/users/getUniqueUserUseCase'
import { PrismaReservationRepository } from '../../../repository/prisma/prisma-reservation-repository'
import { avaliationUser } from '../../../use-cases/users/middlewares/avaliationUser'
import { avaliationProvider } from '../../../use-cases/users/middlewares/avaliationProvider'
import { AuthenticatedUser } from '../../../use-cases/reservation/utils/authenticatedUser'

export async function userGetUnique(request: FastifyRequest, response: FastifyReply) {
  //const { email } = request.params as { email: string }
  try {
    const loggedUserEmail = (request.user as AuthenticatedUser).sub
    const userRepository = new PrismaUsersRepository();
    const reservationRepository = new PrismaReservationRepository();
    const getUniqueUserUseCase = new GetUniqueUserUseCase(userRepository);
    const avaliation = await avaliationProvider(reservationRepository, loggedUserEmail);
    const users = await getUniqueUserUseCase.execute(loggedUserEmail);
    const result = { ...users, avaliation };
    console.log(result);
    return response.status(200).send(result);
  } catch (error) {
    if (error instanceof UserError) {
      return response.status(error.status).send({ message: error.message })
    }
  }
}
