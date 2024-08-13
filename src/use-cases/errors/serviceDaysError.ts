export class ServiceDaysError extends Error {
    public readonly status: number
    constructor(message: string, status: number) {
        super('Service days error: ' + message)
        this.status = status
    }
}

export class StartingDateBiggerThanEndDate extends ServiceDaysError {
    constructor() {
        super('The informed date must be bigger than the current date.', 400)
    }
}