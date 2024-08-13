import { DateTime } from "luxon"
import { ServiceWithRelations } from "../../../repository/prisma/prismaServicesRepository"
import { ReservationError } from "../../errors/apiError"
import { ReservationDateNotOnServiceDaysError, ReservationDatesOnDifferentDaysError, ReservationDateTooOldError, ReservationEndTimeError, ReservationWrongPeriodError } from "../../errors/reservationError"

export async function validateTimes(service: ServiceWithRelations, startingTime: Date, endTime: Date) {
    const currentTime_DT = DateTime.now()
    const startingTime_DT = DateTime.fromISO(startingTime.toISOString(), { setZone: true })
    const endTime_DT = DateTime.fromISO(endTime.toISOString(), { setZone: true })


    const serviceDays = service.serviceDays.map(serviceDay => {
        return DateTime.fromISO(serviceDay.date.toISOString(), { setZone: true }).day
    })
    const period = service.serviceDays[0].period

    if (startingTime_DT.day !== endTime_DT.day) {
        throw new ReservationDatesOnDifferentDaysError()
    }

    if (!serviceDays.includes(startingTime_DT.day)) {
        throw new ReservationDateNotOnServiceDaysError()
    }

    if (startingTime_DT >= endTime_DT) {
        throw new ReservationEndTimeError()
    }

    if (startingTime_DT && (startingTime_DT.toISO() < currentTime_DT.toISO())) {
        throw new ReservationDateTooOldError()
    }

    if ((period === "MORNING" && (startingTime_DT.hour < 6 || endTime_DT.hour > 12)) ||
        (period === "AFTERNOON" && (startingTime_DT.hour < 12 || endTime_DT.hour > 18))) {
        throw new ReservationWrongPeriodError()
    }
}