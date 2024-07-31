import { Reservation } from "@prisma/client";
import { ReservationRepository } from "../../../repository/reservation-repository";

export async function avaliationUser(reservationRepository: ReservationRepository, email: string) {
    const avaliation = await reservationRepository.findAvaliationAverage(email);
    if(avaliation === null) {
        return 0;
    }
    console.log(avaliation)
    return 3;
}