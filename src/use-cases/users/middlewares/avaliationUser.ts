import { ReservationRepository } from "../../../repository/reservationRepository";

export async function avaliationUser(reservationRepository: ReservationRepository, email: string) {
    const avaliation = await reservationRepository.findAvaliationAverage(email);
    if (avaliation === null || isNaN(avaliation)) {
        return 0;
    }
    return avaliation;
}
