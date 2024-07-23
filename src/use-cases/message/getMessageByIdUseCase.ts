import { Message } from "@prisma/client";
import { getMessageDTO } from "../../dtos/message/create-message-dto";
import { MessagesRepository } from "../../repository/message-repository";
import { MessageError } from "../errors/message-error";

export class GetMessageByIdUseCase {
    constructor(private messagesRepository: MessagesRepository) { }

    async execute(data: getMessageDTO): Promise<Message | null> {
        const message = await this.messagesRepository.findById(data.id)

        if (!message) {
            throw new MessageError("Message does not exist.", 404)
        }

        return message
    }
}