import { Reservation } from "@prisma/client";
import { ReservationRepository } from "../../../repository/reservationRepository";

export async function avaliationProvider(reservationRepository: ReservationRepository, email: string) {
    const avaliation = await reservationRepository.findAvaliationAverageProvider(email);
    if (avaliation === null || isNaN(avaliation)) {
        return 0;
    }
    return avaliation;
}