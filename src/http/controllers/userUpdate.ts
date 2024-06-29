import { FastifyReply, FastifyRequest } from "fastify";
import { prisma } from "../../lib/prisma";
import { hash } from "bcryptjs";
import { z } from "zod";

const documentTypeEnum = z.enum(["RG", "CNH", "Passport"]);

export async function userUpdate(request: FastifyRequest, response: FastifyReply) {
        const { email } = request.params as { email: string };

        const user = await prisma.user.findUnique({
            where: {
                email
            }
        });

        if (!user) {
            return response.status(404).send();
        }

        const updateBodySchema = z.object({
            email: z.string().email().optional(),
            profilePicture: z.string().optional(),
            password: z.string().min(6).optional(),
            phoneNumber: z.string().min(12).optional(),
            fullName: z.string().min(8).optional(),
            documentFront: z.string().optional(),
            documentBack: z.string().optional(),
            documentType: documentTypeEnum.optional(),
            verified: z.boolean().optional(),
        });

        const {
            profilePicture,
            password,
            phoneNumber,
            fullName,
            documentFront,
            documentBack,
            documentType,
            verified,
        } = updateBodySchema.parse(request.body);

        const password_hash = password ? await hash(password, 6) : undefined;

        try {
            await prisma.user.update({
                where: {
                    email
                },
                data: {
                    profilePicture,
                    password: password_hash,
                    phoneNumber,
                    fullName,
                    documentFront,
                    documentBack,
                    documentType,
                    verified,
                }
            });
        } catch (error) {
            return response.status(500).send('Update failed');
        }

        return response.status(204).send();
}