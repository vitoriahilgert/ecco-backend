import { FastifyRequest, FastifyReply } from 'fastify';
import { prisma } from '../../lib/prisma';

export async function userDelete(request: FastifyRequest, response: FastifyReply) {
        const { email } = request.params as { email: string };

        const user = await prisma.user.findUnique({
            where: {
                email
            }
        });

        if (!user) {
            return response.status(404).send();
        }

        try{
            await prisma.user.delete({
                where: {
                    email
                }
            });
        } catch (error) {
            return response.status(500).send('Delete failed');
        }

        return response.status(204).send();
}