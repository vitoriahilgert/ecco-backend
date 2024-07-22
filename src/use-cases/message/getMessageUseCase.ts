import { MessagesRepository } from "../../repository/message-repository"
import { MessageNotFound } from "../errors/message-error"

export class GetMessageUseCase{
    constructor(private messagesRepository: MessagesRepository) {}

    async execute() {
        const message = await this.messagesRepository.findMany()
        if (!message) {
            throw new MessageNotFound()
        }
    }
}