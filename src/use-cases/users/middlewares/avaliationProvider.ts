import { Reservation } from "@prisma/client";
import { ReservationRepository } from "../../../repository/reservation-repository";

export async function avaliationProvider(reservationRepository: ReservationRepository, email: string) {
    const avaliation = await reservationRepository.findAvaliationAverageProvider(email);
    if(avaliation === null) {
        return 0;
    }
    console.log(avaliation);
    return avaliation;
}