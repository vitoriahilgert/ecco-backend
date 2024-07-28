export class SubCategoryError extends Error {
    public readonly status: number
    constructor(message: string, status: number) {
        super('SubCategory error: ' + message)
        this.status = status
    }
}

export class SubCategoryNotFound extends SubCategoryError {
    constructor() {
        super('SubCategory not found', 404)
    }
}

export class SubCategoryDoesNotMatch extends SubCategoryError {
    constructor() {
        super('SubCategory does not match the informed category', 400)
    }
}