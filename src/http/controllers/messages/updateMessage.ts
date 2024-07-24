import { UUID } from "crypto";
import { FastifyReply, FastifyRequest } from "fastify";
import { updateMessageDTOSchema } from "../../../dtos/message/create-message-dto";
import { PrismaMessagesRepository } from "../../../repository/prisma/prisma-message-repository";
import { UpdateMessageUseCase } from "../../../use-cases/message/updateMessageUseCase";
import { MessageError } from "../../../use-cases/errors/message-error";

export async function updateMessage(request: FastifyRequest, reply: FastifyReply) {
    const { id } = request.params as { id: UUID }
    const data = updateMessageDTOSchema.parse(request.body)

    try {
        const messagesRepository = new PrismaMessagesRepository()
        const updateMessageUseCase = new UpdateMessageUseCase(messagesRepository)
        const message = await updateMessageUseCase.execute(id, data)
        return reply.status(200).send(message)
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