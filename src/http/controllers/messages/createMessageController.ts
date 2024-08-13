import { Message } from "@prisma/client"
import { create } from "domain"
import { FastifyReply, FastifyRequest } from "fastify"
import { createMessageDTO, createMessageDTOSchema } from "../../../dtos/message/createMessageDTO"
import { PrismaMessagesRepository } from "../../../repository/prisma/prismaMessageRepository"
import { PrismaUsersRepository } from "../../../repository/prisma/prismaUsersRepository"
import { CreateMessageUseCase } from "../../../use-cases/message/createMessageUseCase"
import { MessageError } from "../../../use-cases/errors/messageError"
import { PrismaReservationRepository } from "../../../repository/prisma/prismaReservationRepository"
import { AuthenticatedUser } from "../../../use-cases/reservation/utils/authenticatedUser"
import { ReservationError } from "../../../use-cases/errors/reservationError"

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
        if (error instanceof MessageError || error instanceof ReservationError) {
            reply.status(error.status).send({
                message: error.message
            })
        }
        return reply.status(500).send({
            message: error
        })
    }
}