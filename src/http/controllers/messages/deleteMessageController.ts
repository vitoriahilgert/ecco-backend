import { FastifyReply, FastifyRequest } from "fastify";
import { PrismaMessagesRepository } from "../../../repository/prisma/prismaMessageRepository";
import { MessageError } from "../../../use-cases/errors/messageError";
import { getMessageDTOSchema } from "../../../dtos/message/createMessageDTO";
import { GetMessageByIdUseCase } from "../../../use-cases/message/getMessageByIdUseCase";
import { DeleteMessageUseCase } from "../../../use-cases/message/deleteMessageUseCase";

export async function deleteMessage(request: FastifyRequest, reply: FastifyReply) {
    const data = getMessageDTOSchema.parse(request.params)
    try {
        const messagesRepository = new PrismaMessagesRepository()
        const deleteMessageUseCase = new DeleteMessageUseCase(messagesRepository)
        await deleteMessageUseCase.execute(data)
        return reply.status(204).send()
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