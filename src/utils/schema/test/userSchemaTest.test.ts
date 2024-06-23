const { z } = require('zod');
const { userCore } = require('../user/userSchema'); // Atualize o caminho


// Dados válidos para testar
const validData = {
  name: "John Doe",
  celular: "1234567890",
  password: "password123",
  email: "johndoe@example.com",
  front_document: { name: "front_document.pdf", type: "application/pdf", size: 1234 },
  back_document: { name: "back_document.pdf", type: "application/pdf", size: 1234 },
  document_type: "RG",
  checked: true,
};

// Dados inválidos para testar
const invalidData = {
  name: "Jo",
  celular: "123-456-7890",
  password: "pass",
  email: "invalid-email",
  front_document: "not-a-file",
  back_document: "not-a-file",
  document_type: "InvalidType",
  checked: "not-a-boolean",
};

describe('userCore schema validation', () => {
  it('should validate correct data', () => {
    expect(() => userCore.parse(validData)).not.toThrow();
  });

  it('should throw validation errors for incorrect data', () => {
    expect(() => userCore.parse(invalidData)).toThrow();
  });

  it('should throw specific validation errors for each field', () => {
    try {
      userCore.parse(invalidData);
    } catch (error) {
      if (error instanceof z.ZodError) {
        const errors = error.errors;

        // Adicione este console.log para inspecionar os erros
        console.log(errors);

        expect(errors.some(e => e.message === 'Must be 5 or more characters long')).toBeTruthy();
        expect(errors.some(e => e.message === 'celular must be a valid number')).toBeTruthy();
        expect(errors.some(e => e.message === 'Must be 8 or more characters long')).toBeTruthy();
        expect(errors.some(e => e.message === 'Invalid email address')).toBeTruthy();
        expect(errors.some(e => e.message === 'document_type must be RG, CNH or Passaport')).toBeTruthy();
      }
    }
  });
});

