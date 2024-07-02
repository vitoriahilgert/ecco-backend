export class ServiceError extends Error {
    public readonly status: number
    constructor(message: string, status: number) {
        super("Service error: " + message)
        this.status = status
    }
}