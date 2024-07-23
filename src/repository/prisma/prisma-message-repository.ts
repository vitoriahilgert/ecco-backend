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

  async delete(id: string): Promise<void> {
    await prisma.message.delete({
      where: {
        id,
      },
    })
  }

  async update(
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

  async findById(id: string): Promise<Message | null> {
    return prisma.message.findUnique({
      where: {
        id,
      },
    })
  }

  async findByReservation(id: string): Promise<Message[] | null> {
    return await prisma.message.findMany({
      where: { reservationID: id }
    })
  }
}