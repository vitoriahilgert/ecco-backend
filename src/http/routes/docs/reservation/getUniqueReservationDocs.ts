export function getUniqueDocs() {
    return {
        description: 'Get a unique reservation by id',
        tags: ['Reservation'],
        summary: 'Get a unique reservation by id',
        params: {
            type: 'object',
            properties: {
                id: {
                    type: 'string',
                    description: 'Reservation id',
                },
            },
            required: ['id'],
        },
        response: {
            200: {
                description: 'Successful response',
                type: 'object',
                properties: {
                    id: { type: 'string' },
                    rejectionReason: { type: 'string' },
                    endTime: { type: 'string', format: 'date-time' },
                    startingTime: { type: 'string', format: 'date-time' },
                    addressNumber: { type: 'integer' },
                    addressStreet: { type: 'string' },
                    addressNeighborhood: { type: 'string' },
                    addressCity: { type: 'string' },
                    addressState: { type: 'string' },
                    addressCEP: { type: 'string' },
                    comment: { type: 'string' },
                    solicitationDate: { type: 'string', format: 'date-time' },
                    commentReviewForProvider: { type: 'string' },
                    ratingReviewForProvider: { type: 'number' },
                    commentReviewForClient: { type: 'string' },
                    ratingReviewForClient: { type: 'number' },
                    status: { type: 'string' },
                    userEmail: { type: 'string', format: 'email' },
                    serviceId: { type: 'string' },
                },
            },
            404: {
                description: 'Reservation not found',
                type: 'object',
                properties: {
                    message: { type: 'string' },
                },
            },
        },
    };
}
