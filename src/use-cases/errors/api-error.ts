export class ServiceError extends Error {
    public readonly status: number
    constructor(message: string, status: number) {
        super('Service error: ' + message)
        this.status = status
    }
}

export class ServiceDayError extends Error {
    public readonly status: number
    constructor(message: string, status: number) {
        super('Service day error: ' + message)
        this.status = status
    }
}

export class ReservationError extends Error {
    public readonly status: number
    constructor(message: string, status: number) {
        super('Reservation error: ' + message)
        this.status = status
    }
}
