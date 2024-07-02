import { z } from "zod";
import { FastifyRequest, FastifyReply } from 'fastify';
import { createUserDTOSchema } from "../../dtos/user/user-dto";
import { PrismaUsersRepository } from "../../repostiories/prisma/prisma-users-repository";
import { UserError } from "../../use-cases/errors/user-errors";
import { CreateUserUseCase } from "../../use-cases/users/create-usercase";

export async function userCreate(request: FastifyRequest, response: FastifyReply) {
    const registerBodySchema = createUserDTOSchema.parse(request.body)

    try{
        const userRepository = new PrismaUsersRepository();
        const createUserUseCase = new CreateUserUseCase(userRepository);
        await   createUserUseCase.execute(registerBodySchema);
        return  response.status(201).send();
    }
    catch(error){
        if(error instanceof UserError){
            return response.status(error.status).send({message: error.message})
        }   
    }
}

/*
  email          String            @id @unique @db.VarChar(255)
  profilePicture String?
  phoneNumber    String            @unique
  password       String            @db.VarChar(255)
  fullName       String            @db.VarChar(255)
  documentFront  String?
  documentBack   String?
  documentType   UserDocumentType?
  verified       Boolean           @default(false)
*/