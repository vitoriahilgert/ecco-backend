import { Message } from "@prisma/client"
import { create } from "domain"
import { FastifyReply, FastifyRequest } from "fastify"
import { createMessageDTO, createMessageDTOSchema } from "../../../dtos/message/create-message-dto"
import { PrismaMessagesRepository } from "../../../repository/prisma/prisma-message-repository"
import { PrismaUsersRepository } from "../../../repository/prisma/prisma-users-repository"
import { CreateMessageUseCase } from "../../../use-cases/message/createMessageUseCase"
import { MessageError } from "../../../use-cases/errors/message-error"
import { PrismaReservationRepository } from "../../../repository/prisma/prisma-reservation-repository"
import { AuthenticatedUser } from "../../../use-cases/reservation/utils/authenticatedUser"

export async function createMessage(request: FastifyRequest, reply: FastifyReply) {
    const requestBody = {
        ...request.body as Omit<createMessageDTO, 'userEmail'>,
        userEmail: (request.user as AuthenticatedUser).sub,
    }
    const data = createMessageDTOSchema.parse(requestBody)
    const messagesRepository = new PrismaMessagesRepository()
    const usersRepository = new PrismaUsersRepository()
    const reservationRepository = new PrismaReservationRepository()
    const createMessageUseCase = new CreateMessageUseCase(messagesRepository, usersRepository, reservationRepository)
    try {
        const message = await createMessageUseCase.execute(data)
        return reply.status(201).send(message)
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