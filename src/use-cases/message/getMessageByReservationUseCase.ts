import { Message } from "@prisma/client"
import { getMessageDTO } from "../../dtos/message/create-message-dto"
import { MessagesRepository } from "../../repository/message-repository"
import { ReservationRepository } from "../../repository/reservation-repository"
import { MessageError, MessageNotFound } from "../errors/message-error"

export class GetMessageByReservationUseCase {
    constructor(private messagesRepository: MessagesRepository) { }

    async execute(data: getMessageDTO): Promise<Message[]> {
        const messages = await this.messagesRepository.findByReservation(data.id)

        if (!messages) {
            throw new MessageError("Reservation does not exist.", 404)
        }

        return messages
    }
}