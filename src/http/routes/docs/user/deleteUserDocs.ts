export function deleteUserDocs() {
  const schema = {
    description: 'Delete a user by email',
    summary: 'Delete a user by email',
    tags: ['User'],
    params: {
      type: 'object',
      properties: {
        email: { type: 'string' },
      },
    },
    response: {
      200: {
        description: 'User deleted successfully',
        type: 'object',
        properties: {
          message: { type: 'string' },
        },
      },
    },
  }
  return schema
}
