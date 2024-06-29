import { z } from "zod";
import { prisma } from './../../lib/prisma';
import { FastifyRequest, FastifyReply } from 'fastify';
import { hash } from "bcryptjs";

// Definindo as opções válidas para o enum
const documentTypeEnum = z.enum(["RG", "CNH", "Passport"]);

export async function userCreate(request: FastifyRequest, response: FastifyReply) {
    const registerBodySchema = z.object({
        email: z.string().email(),
        profilePicture: z.string().optional(),
        password: z.string().min(6),
        phoneNumber: z.string().min(12),
        fullName: z.string().min(8),
        documentFront: z.string().optional(),
        documentBack: z.string().optional(),
        documentType: documentTypeEnum.optional(),
        verified: z.boolean().optional().default(false),
    });

    const {
        email,
        profilePicture,
        password,
        phoneNumber,
        fullName,
        documentFront,
        documentBack,
        documentType,
        verified,
    } = registerBodySchema.parse(request.body);

    const password_hash = await hash(password, 6);

    const userWithSameEmail = await prisma.user.findUnique({
        where: {
            email
        }
    });

    if(userWithSameEmail){
        return response.status(409).send("Mesmo usuário criado anteriormente!");
    }

    await prisma.user.create({
        data: {
            email,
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

    return response.status(201).send();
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