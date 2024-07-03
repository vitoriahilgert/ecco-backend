import { FastifyReply, FastifyRequest } from "fastify";

export async function profile(request: FastifyRequest,reply: FastifyReply){

    const userRepository = new PrismaUsersRepository();
    const createUserUseCase = new CreateUserUseCase(userRepository);
    const profile = await getUserProfile.execute


    return reply.status(200).send(user:{
        ...userCore,
        password : undefined
    },)
}