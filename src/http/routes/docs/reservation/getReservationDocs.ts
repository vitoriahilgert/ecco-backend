export function getAllDocs() {
    return {
        description: 'Get all reservations',
        tags: ['Reservation'],
        summary: 'Get all reservations',
        response: {
            200: {
                description: 'Successful response',
                type: 'array',
                items: {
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
                    }
                }
            },
            404: {
                description: 'Reservations not found',
                type: 'object',
                properties: {
                    message: { type: 'string' },
                },
            },
        },
    };
}
