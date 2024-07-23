import { UUID } from "crypto";
import { MessagesRepository } from "../../repository/message-repository";
import { updateMessageDTO } from "../../dtos/message/create-message-dto";
import { Message } from "@prisma/client";
import { MessageNotFound } from "../errors/message-error";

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