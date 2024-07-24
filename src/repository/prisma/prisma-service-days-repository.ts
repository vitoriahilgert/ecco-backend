import { ServiceDay } from "@prisma/client";
import { CreateServiceDaysDTO, UpdateServiceDaysDTO } from "../../dtos/service/service-day-dto";
import { ServiceDayRepository } from "../service-days-repository";
import { prisma } from "../../lib/prisma";

export class PrismaServiceDaysRepository implements ServiceDayRepository {
    async createByService(data: CreateServiceDaysDTO[]): Promise<ServiceDay[]> {
        const createdServiceDays: ServiceDay[] = [];

        for (const serviceDayData of data) {
            const createdServiceDay = await prisma.serviceDay.create({
                data: serviceDayData,
            });
            createdServiceDays.push(createdServiceDay);
        }

        return createdServiceDays;
    }
    async removeByService(serviceId: string): Promise<void> {
        await prisma.serviceDay.deleteMany({
            where: { serviceId }
        })
    }

    async updateByService(data: UpdateServiceDaysDTO[]): Promise<ServiceDay[]> {
        const updatedServiceDays: ServiceDay[] = [];

        for (const serviceDayData of data) {
            const updatedServiceDay = await prisma.serviceDay.update({
                where: { id: serviceDayData.id },
                data: serviceDayData,
            });
            updatedServiceDays.push(updatedServiceDay);
        }
        return updatedServiceDays;
    }

    async findById(id: string): Promise<ServiceDay | null> {
        return await prisma.serviceDay.findUnique({
            where: { id }
        })
    }
    async findByService(id: string): Promise<ServiceDay[]> {
        return await prisma.serviceDay.findMany({
            where: { serviceId: id }
        })
    }
}