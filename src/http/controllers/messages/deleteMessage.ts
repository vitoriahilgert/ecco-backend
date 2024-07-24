import { FastifyReply, FastifyRequest } from "fastify";
import { PrismaMessagesRepository } from "../../../repository/prisma/prisma-message-repository";
import { MessageError } from "../../../use-cases/errors/message-error";
import { getMessageDTOSchema } from "../../../dtos/message/create-message-dto";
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
            message: "Internal server error"
        })
    }
}