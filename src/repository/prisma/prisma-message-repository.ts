import { Message, Prisma } from "@prisma/client"
import { MessagesRepository } from "../message-repository"
import { prisma } from "../../lib/prisma"
import { MessageDTO } from "../../dtos/message/message-dto"
import { createMessageDTO } from "../../dtos/message/create-message-dto"

export class PrismaMessagesRepository implements MessagesRepository {
  async create(data: createMessageDTO): Promise<Message> {
    const message = await prisma.message.create({
      data,
    })
    return message
  }
  async findMany(): Promise<Message[] | null> {
    return prisma.message.findMany()
  }

  async delete(id: string): Promise<void> {
    await prisma.message.delete({
      where: {
        id,
      },
    })
  }

  findbyId(id: string): Promise<Message | null> {
    return prisma.message.findUnique({
      where: {
        id,
      },
    })
  }

  update(
    id: string,
    data: Prisma.MessageUpdateInput,
  ): Promise<Message> {
    return prisma.message.update({
      where: {
        id,
      },
      data,
    })
  }

  findUnique(id: string): Promise<Message | null> {
    return prisma.message.findUnique({
      where: {
        id,
      },
    })
  }
  findById(id: string): Promise<Message | null> {
    return prisma.message.findUnique({
      where: {
        id,
      },
    })
  }
}