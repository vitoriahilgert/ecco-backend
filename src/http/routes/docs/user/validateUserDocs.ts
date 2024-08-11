export function validateUserDocs() {
  const schema = {
    description: 'Validate a user document',
    summary: 'Validate a user document',
    tags: ['User'],
    params: {
      type: 'object',
      properties: {
        email: { type: 'string' },
      },
    },
    body: {
      type: 'object',
      properties: {
        email: { type: 'string' },
        documentFront: { type: 'string' },
        documentBack: { type: 'string' },
        documentType: { type: 'string' },
      },
    },
    response: {
      200: {
        description: 'User document validated successfully',
        type: 'object',
        properties: {
          message: { type: 'string' },
        },
      },
    },
  }
  return schema
}
