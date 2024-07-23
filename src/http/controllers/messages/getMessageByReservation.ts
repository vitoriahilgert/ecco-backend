import { FastifyReply, FastifyRequest } from "fastify";
import { getMessageDTOSchema } from "../../../dtos/message/create-message-dto";
import { PrismaMessagesRepository } from "../../../repository/prisma/prisma-message-repository";
import { GetMessageByReservationUseCase } from "../../../use-cases/message/getMessageByReservationUseCase";
import { MessageError } from "../../../use-cases/errors/message-error";

export async function getMessageByReservation(request: FastifyRequest, reply: FastifyReply) {
    const data = getMessageDTOSchema.parse(request.params)
    try {
        const messagesRepository = new PrismaMessagesRepository()
        const getMessageByReservationUseCase = new GetMessageByReservationUseCase(messagesRepository)
        const messages = await getMessageByReservationUseCase.execute(data)
        return reply.status(200).send(messages)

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