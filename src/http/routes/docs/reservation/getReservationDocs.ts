import { nullable } from "zod";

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
                        id: { type: 'string', format: 'uuid' },
                        rejectionReason: { type: 'string', enum: ['DISTANCE_TOO_LARGE', 'NEGATIVE_HISTORY', 'UNAVAILABLE_TIME'], nullable: true },
                        comment: { type: 'string', nullable: true },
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
                        userEmail: { type: 'string', format: 'uuid' },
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
