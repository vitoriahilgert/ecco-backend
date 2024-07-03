import { FastifyReply, FastifyRequest } from "fastify";
import { prisma } from "../../lib/prisma";
import { GetManyUserUseCase } from "../../use-cases/users/getmany-serucase";
import { PrismaUsersRepository } from "../../repostiories/prisma/prisma-users-repository";
import { UserError } from "../../use-cases/errors/user-errors";

export async function userGet(request: FastifyRequest, response: FastifyReply){
        try{
                const userRepository = new PrismaUsersRepository();
                const getManyUserUseCase = new GetManyUserUseCase(userRepository);
                const users = await getManyUserUseCase.execute();
                return response.status(200).send(users);
            } catch(error){
                if(error instanceof UserError){
                    return response.status(error.status).send({message: error.message})
                }   
            }
}