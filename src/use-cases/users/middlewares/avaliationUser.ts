import { ReservationRepository } from "../../../repository/reservation-repository";

export async function avaliationUser(reservationRepository: ReservationRepository, email: string) {
    const avaliation = await reservationRepository.findAvaliationAverage(email);
    if(avaliation === null || isNaN(avaliation)) {
        return 0;
    }
    return avaliation;
}
