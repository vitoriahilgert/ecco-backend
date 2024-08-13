import { Message } from "@prisma/client"
import { getMessageDTO } from "../../dtos/message/createMessageDTO"
import { MessagesRepository } from "../../repository/messageRepository"
import { ReservationRepository } from "../../repository/reservationRepository"
import { MessageError, MessageNotFound } from "../errors/messageError"
import { IdReservationNotFoundError } from "../errors/reservationError"

export class GetMessageByReservationUseCase {
    constructor(private messagesRepository: MessagesRepository) { }

    async execute(data: getMessageDTO): Promise<Message[]> {
        const messages = await this.messagesRepository.findByReservation(data.id)

        if (!messages) {
            throw new IdReservationNotFoundError()
        }

        return messages
    }
}