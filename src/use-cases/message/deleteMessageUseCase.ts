import { Message } from "@prisma/client";
import { getMessageDTO } from "../../dtos/message/createMessageDTO";
import { MessagesRepository } from "../../repository/messageRepository";
import { MessageError, MessageNotFound } from "../errors/messageError";

export class DeleteMessageUseCase {
    constructor(private messagesRepository: MessagesRepository) { }

    async execute(data: getMessageDTO): Promise<void> {
        const message = await this.messagesRepository.findById(data.id)

        if (!message) {
            throw new MessageNotFound()
        }

        await this.messagesRepository.delete(data.id)
    }
}