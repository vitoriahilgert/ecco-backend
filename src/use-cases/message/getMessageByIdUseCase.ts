import { Message } from "@prisma/client";
import { getMessageDTO } from "../../dtos/message/createMessageDTO";
import { MessagesRepository } from "../../repository/messageRepository";
import { MessageError, MessageNotFound } from "../errors/messageError";

export class GetMessageByIdUseCase {
    constructor(private messagesRepository: MessagesRepository) { }

    async execute(data: getMessageDTO): Promise<Message | null> {
        const message = await this.messagesRepository.findById(data.id)

        if (!message) {
            throw new MessageNotFound()
        }

        return message
    }
}