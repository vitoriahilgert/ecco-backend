import { Message } from "@prisma/client"
import { createMessageDTO } from "../../dtos/message/create-message-dto"
import { UsersRepositories } from "../../repository/users-repository"
import { MessagesRepository } from "../../repository/message-repository"
import { UserNotFound } from "../errors/user-errors"
import { ReservationRepository } from "../../repository/reservation-repository"

export class CreateMessageUseCase {
    constructor(private messagesRepository: MessagesRepository, private usersRepository: UsersRepositories, private reservationRepository: ReservationRepository) {}
    async execute(data: createMessageDTO): Promise<Message> {

        const { id, message, userEmail, date, reservationID } = data
        const reservation = await this.reservationRepository.findById(reservationID)
        const user = await this.usersRepository.findbyEmail(userEmail)
        if(!user) {
            throw new UserNotFound()
        }
        const createMessage = await this.messagesRepository.create({
            id,
            message,
            date,
            userEmail,
            reservationID
        })
        return createMessage
    }
}