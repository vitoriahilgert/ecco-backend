export class UserError extends Error {
    public readonly status: number
    constructor(message: string, status: number) {
        super("User error: " + message)
        this.status = status
    }
}
