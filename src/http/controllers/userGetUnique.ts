import { FastifyReply, FastifyRequest } from "fastify";
import { z } from "zod";
import { prisma } from "../../lib/prisma";

export async function userGetUnique(request: FastifyRequest, response: FastifyReply) {
    const { email } = request.params as { email: string };

    const user = await prisma.user.findUnique({
        where: {
            email,
        },
    });

    if (!user) {
        return response.status(404).send();
    }

    return response.status(200).send(user);
}