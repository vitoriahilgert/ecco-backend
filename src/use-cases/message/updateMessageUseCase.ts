import { UUID } from "crypto";
import { MessagesRepository } from "../../repository/messageRepository";
import { updateMessageDTO } from "../../dtos/message/createMessageDTO";
import { Message } from "@prisma/client";
import { MessageNotFound } from "../errors/messageError";

export class UpdateMessageUseCase {
    constructor(private messagesRepository: MessagesRepository) { }

    async execute(id: UUID, data: updateMessageDTO): Promise<Message> {
        const message = await this.messagesRepository.findById(id)

        if (!message) {
            throw new MessageNotFound()
        }

        const updateMessage = await this.messagesRepository.update(id, data)
        return updateMessage
    }
}