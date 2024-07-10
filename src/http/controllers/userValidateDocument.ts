import { FastifyReply, FastifyRequest } from "fastify";
import { ValidateDocumentDTO, validateDocumentDTOSchema } from "../../dtos/user/validate-document-dto";
import { PrismaUsersRepository } from "../../repostiories/prisma/prisma-users-repository";
import { ValidateDocumentUseCase } from "../../use-cases/users/validateDocumentUseCase";
import { UserError } from "../../use-cases/errors/user-errors";

export async function userValidateDocument(request: FastifyRequest, reply: FastifyReply) {
    const { email } = request.params as { email: string }
    const body = request.body as Omit<ValidateDocumentDTO, 'email'>
    const data = validateDocumentDTOSchema.parse({ email, ...body })

    try {
        const usersRepository = new PrismaUsersRepository()
        const validateDocumentUseCase = new ValidateDocumentUseCase(usersRepository)
        await validateDocumentUseCase.execute(data)
    } catch (error) {
        if (error instanceof UserError) {
            return reply.status(error.status).send({ message: error.message })
        }
    }
    return reply.status(200).send({ message: 'Document validated successfully' })
}