export function createReviewDocs() {
    const schema = {
        description: 'Create a review about a completed service',
        tags: ['Reservation'],
        summary: 'Create a review about a completed service',
        body: {
            type: 'object',
            required: ['id', 'comment', 'rating'],
            properties: {
                id: { type: 'string', format: 'uuid' },
                comment: { type: 'string' },
                rating: { type: 'number', minimum: 0, maximum: 5 }
            },
        },
        response: {
            201: {
                description: 'Review created successfully',
                type: 'object',
                properties: {
                    id: { type: 'string', format: 'uuid' },
                    rejectionReason: { type: 'string', enum: ['DISTANCE_TOO_LARGE', 'NEGATIVE_HISTORY', 'UNAVAILABLE_TIME'], nullable: true },
                    startingTime: { type: 'string', format: 'date-time' },
                    endTime: { type: 'string', format: 'date-time' },
                    addressNumber: { type: 'integer' },
                    addressStreet: { type: 'string', maxLength: 255 },
                    addressNeighborhood: { type: 'string', maxLength: 255 },
                    addressCity: { type: 'string', maxLength: 255 },
                    addressState: { type: 'string', maxLength: 255 },
                    addressCEP: { type: 'string', },
                    solicitationDate: { type: 'string', format: 'date-time' },
                    commentReviewForProvider: { type: 'string', nullable: true },
                    ratingReviewForProvider: { type: 'number', nullable: true },
                    commentReviewForClient: { type: 'string', nullable: true },
                    ratingReviewForClient: { type: 'number', nullable: true },
                    status: { type: 'string', enum: ['REQUESTED', 'CONFIRMED', 'CANCELLED'] },
                },
            },
            401: {
                description: 'Permission errors',
                type: 'object',
                properties: {
                    message: { type: 'string' }
                },
                examples: [
                    { message: 'Review can only occur when a service is completed' },
                    { message: 'User is not a part of this reservation' }
                ]
            },
            404: {
                description: 'Reservation or service not Found',
                type: 'object',
                properties: {
                    message: { type: 'string' },
                },
                examples: [
                    { message: 'Reservation not found' },
                    { message: 'Service not found' },
                ]
            },
        },
    }
    return schema
}
