import { FastifyReply, FastifyRequest } from "fastify";
import { prisma } from "../../lib/prisma";

export async function userGet(request: FastifyRequest, response: FastifyReply){
        const users = await prisma.user.findMany();
    
        return response.status(200).send(users);
}