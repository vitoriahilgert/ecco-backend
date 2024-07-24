import { Message, Prisma } from "@prisma/client"
import { createMessageDTO } from "../dtos/message/create-message-dto"

export interface MessagesRepository {
    create(data: createMessageDTO): Promise<Message>
    delete(id: string): Promise<void>
    update(id: string, data: Prisma.MessageUpdateInput): Promise<Message>
    findByReservation(id: string): Promise<Message[] | null>
    findById(id: string): Promise<Message | null>
}