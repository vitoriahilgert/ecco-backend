export class CategoryError extends Error {
    public readonly status: number
    constructor(message: string, status: number) {
        super('Category error: ' + message)
        this.status = status
    }
}

export class CategoryNotFound extends CategoryError {
    constructor() {
        super('Category not found', 404)
    }
}