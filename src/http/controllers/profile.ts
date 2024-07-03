import { FastifyReply, FastifyRequest } from "fastify";

export async function profile(request: FastifyRequest,reply: FastifyReply){

    const getUserProfile = 
    const profile = await getUserProfile.execute


    return reply.status(200).send(user:{
        ...userCore,
        password : undefined
    },)
}