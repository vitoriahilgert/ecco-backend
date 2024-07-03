import { FastifyRequest, FastifyReply } from 'fastify';
import { prisma } from '../../lib/prisma';
import { PrismaUsersRepository } from '../../repostiories/prisma/prisma-users-repository';
import { DeleteUserUseCase } from '../../use-cases/users/delete-usercase';
import { UserError } from '../../use-cases/errors/user-errors';

export async function userDelete(request: FastifyRequest, response: FastifyReply) {
        const { email } = request.params as { email: string };

        try{
            const userRepository = new PrismaUsersRepository();
            const createUserUseCase = new DeleteUserUseCase(userRepository);
            await createUserUseCase.execute(email);
        } catch(error){
            if(error instanceof UserError){
                return response.status(error.status).send({message: error.message})
            }   
        }
        return response.status(204).send();
}