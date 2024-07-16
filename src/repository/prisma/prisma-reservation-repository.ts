import { Prisma } from "@prisma/client";
import { prisma } from "../../lib/prisma";
import { ReservationRepository } from "../reservation-repository";

export class PrismaReservationRepository implements ReservationRepository {
    async create(data: Prisma.ReservationCreateInput) {
        return prisma.reservation.create({
        data,
        })
}

