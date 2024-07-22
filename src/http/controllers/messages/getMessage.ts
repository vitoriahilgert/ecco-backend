import { FastifyReply, FastifyRequest } from "fastify";
import { PrismaMessagesRepository } from "../../../repository/prisma/prisma-message-repository";
import { MessageError } from "../../../use-cases/errors/message-error";
import { GetMessageUseCase } from "../../../use-cases/message/getMessageUseCase";

export async function getMessage(request:FastifyRequest, response: FastifyReply) {
    const messagesRepository = new PrismaMessagesRepository()
    const getMessageUseCase = new GetMessageUseCase(messagesRepository)
    try {
        const message = await getMessageUseCase.execute()
        return response.status(200).send(message)
    } catch (error) {
        if (error instanceof MessageError) {
            response.status(error.status).send({
                message: error.message
            })
        }
        return response.status(500).send({
            message: "Internal server error"
        })
    }
    
}