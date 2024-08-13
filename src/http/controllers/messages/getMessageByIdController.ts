import { FastifyReply, FastifyRequest } from "fastify";
import { PrismaMessagesRepository } from "../../../repository/prisma/prismaMessageRepository";
import { MessageError } from "../../../use-cases/errors/messageError";
import { getMessageDTOSchema } from "../../../dtos/message/createMessageDTO";
import { GetMessageByIdUseCase } from "../../../use-cases/message/getMessageByIdUseCase";

export async function getMessage(request: FastifyRequest, reply: FastifyReply) {
    const data = getMessageDTOSchema.parse(request.params)
    try {
        const messagesRepository = new PrismaMessagesRepository()
        const getMessageByIdUseCase = new GetMessageByIdUseCase(messagesRepository)
        const message = await getMessageByIdUseCase.execute(data)
        return reply.status(200).send(message)
    } catch (error) {
        if (error instanceof MessageError) {
            reply.status(error.status).send({
                message: error.message
            })
        }
        return reply.status(500).send({
            message: error
        })
    }

}