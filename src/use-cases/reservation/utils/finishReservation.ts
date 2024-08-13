import { DateTime } from "luxon"
import { prisma } from "../../../lib/prisma"
import { IdReservationNotFoundError } from "../../errors/reservationError"

export async function finishReservation(id: string) {
    const reservation = await prisma.reservation.findUnique({
        where: {
            id,
        },
    })
    if (!reservation) {
        throw new IdReservationNotFoundError()
    }
    const currentTime_DT = DateTime.now()
    const reservationEndTime_DT = DateTime.fromISO(reservation.endTime.toISOString(), { setZone: true })
    if (reservationEndTime_DT > currentTime_DT) {
        reservation.status = "COMPLETED"
    }
}