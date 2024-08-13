import { Message } from "@prisma/client"
import { createMessageDTO } from "../../dtos/message/createMessageDTO"
import { UsersRepositories } from "../../repository/usersRepository"
import { MessagesRepository } from "../../repository/messageRepository"
import { UserNotFound } from "../errors/userErrors"
import { ReservationRepository } from "../../repository/reservationRepository"
import { IdReservationNotFoundError } from "../errors/reservationError"

export class CreateMessageUseCase {
    constructor(private messagesRepository: MessagesRepository, private usersRepository: UsersRepositories, private reservationRepository: ReservationRepository) { }
    async execute(data: createMessageDTO): Promise<Message> {

        const { userEmail, reservationID } = data
        const reservation = await this.reservationRepository.findById(reservationID)
        const user = await this.usersRepository.findbyEmail(userEmail)

        if (!user) {
            throw new UserNotFound()
        }

        if (!reservation) {
            throw new IdReservationNotFoundError()
        }

        const createMessage = await this.messagesRepository.create({
            ...data
        })
        return createMessage
    }
}