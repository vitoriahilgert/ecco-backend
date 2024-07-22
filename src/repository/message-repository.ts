import { Message, Prisma } from "@prisma/client"
import { createMessageDTO } from "../dtos/message/create-message-dto"

export interface MessagesRepository {
    create(data: createMessageDTO): Promise<Message>
    findMany(): Promise<Message[] | null>
    delete(id: string): Promise<void>
    findbyId(id: string): Promise<Message | null>
    update(id: string, data: Prisma.MessageUpdateInput): Promise<Message>
    findUnique(id: string): Promise<Message | null>
    findById(id: string): Promise<Message | null>
    }