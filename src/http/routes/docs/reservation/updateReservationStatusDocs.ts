export function updateReservationStatusDocs() {
    return {
        description: 'Update the status of a reservation by its ID',
        tags: ['Reservation'],
        summary: 'Update the status of a reservation by id',
        params: {
            type: 'object',
            required: ['id'],
            properties: {
                id: {
                    type: 'string',
                    format: 'uuid'
                },
            },
        },
        body: {
            type: 'object',
            required: ['status'],
            properties: {
                status: { type: 'string', enum: ['REQUESTED', 'CANCELLED', 'REJECTED', 'ACCEPTED', 'COMPLETED'] },
                rejectionReason: { type: 'string', enum: ['DISTANCE_TOO_LARGE', 'NEGATIVE_HISTORY', 'UNAVAILABLE_TIME'], nullable: true },
            },
        },
        response: {
            200: {
                description: 'Service updated successfully',
                type: 'object',
                properties: {
                    message: { type: 'string' },
                },
                examples: [
                    { message: 'Reservation updated' }
                ],
            },
            400: {
                description: 'Bad request due to validation errors',
                type: 'object',
                properties: {
                    message: { type: 'string' },
                },
                examples: [
                    { message: 'Reservation rejection reason cannot be empty when rejecting a reservation' },
                    { message: 'Reservation rejection reason must be empty when a reservation is not being rejected' },
                ],
            },
            401: {
                description: 'Permission errors',
                type: 'object',
                properties: {
                    message: { type: 'string' },
                },
                examples: [
                    { message: 'Reservation status is not allowed to be updated' },
                    { message: 'Reservation cannot be updated to this status' },
                    { message: 'Cannot update the status of a reservation that has expired. Status = COMPLETED' },
                ],
            },
            404: {
                description: 'Reservation not found',
                type: 'object',
                properties: {
                    message: { type: 'string' },
                },
                examples: [
                    { message: 'Reservation not found' },
                ]
            },
        },
    }
}
