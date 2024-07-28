import { DateTime } from "luxon"
import { ServiceWithRelations } from "../../../repository/prisma/prisma-services-repository"
import { ReservationError } from "../../errors/api-error"

export async function validateTimes(service: ServiceWithRelations, startingTime: Date, endTime: Date) { 
        const currentTime_DT = DateTime.now()
        const startingTime_DT = DateTime.fromISO(startingTime.toISOString(), { setZone: true })
        const endTime_DT = DateTime.fromISO(endTime.toISOString(), { setZone: true })

        
        const serviceDays = service.serviceDays.map(serviceDay => {
            return DateTime.fromISO(serviceDay.date.toISOString(), { setZone: true }).day
        })
        const period = service.serviceDays[0].period
        
        if (startingTime_DT.day !== endTime_DT.day) {
            throw new ReservationError("The starting date and the end date must have the same day.", 400);
        }

        if (!serviceDays.includes(startingTime_DT.day)) {
            throw new ReservationError("The date must be availiable in the possible service days.", 400)
        }

        if (startingTime_DT >= endTime_DT) {
            throw new ReservationError("The starting time must be smaller than the end time.", 400)
        }

        if (startingTime_DT && (startingTime_DT.toISO() < currentTime_DT.toISO())) {
            throw new ReservationError("The informed date must be bigger than the current date.", 400)
        }

        if ((period === "MORNING" && (startingTime_DT.hour < 6 || endTime_DT.hour > 12)) ||
            (period === "AFTERNOON" && (startingTime_DT.hour < 12 || endTime_DT.hour > 18))) {
            throw new ReservationError("The informed time must respect the service's period.", 400)
        }
}