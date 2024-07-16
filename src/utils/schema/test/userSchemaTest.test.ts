<<<<<<< HEAD
import {
  createUserBodySchema,
  UserResponseSchema,
  paramsIdSchema,
  updateUserService,
} from '../user/userSchema'
=======
/*
import { createUserBodySchema, UserResponseSchema, paramsIdSchema, updateUserService } from '../user/userSchema';
>>>>>>> 5e4dc2ac219879f7c812a466b5ef6be50c3dc4dd

describe('User Schemas Validation', () => {
  it('should validate create user body schema', () => {
    const validData = {
      name: 'John Doe',
      celular: '1234567890',
      password: 'password123',
      email: 'johndoe@example.com',
      front_document: {
        name: 'front_document.pdf',
        type: 'application/pdf',
        size: 1234,
      },
      back_document: {
        name: 'back_document.pdf',
        type: 'application/pdf',
        size: 1234,
      },
      document_type: 'RG',
      checked: true,
    }

    const invalidData = {
      name: 'Jo',
      celular: '123-456-7890',
      password: 'pass',
      email: 'invalid-email',
      front_document: 'not-a-file',
      back_document: 'not-a-file',
      document_type: 'InvalidType',
      checked: 'not-a-boolean',
    }

    // Testando dados válidos
    expect(() => createUserBodySchema.parse(validData)).not.toThrow()

    // Testando dados inválidos
<<<<<<< HEAD
    expect(() => createUserBodySchema.parse(invalidData)).toThrow()
  })
})
=======
    expect(() => createUserBodySchema.parse(invalidData)).toThrow();
  });
});
*/
>>>>>>> 5e4dc2ac219879f7c812a466b5ef6be50c3dc4dd
