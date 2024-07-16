<<<<<<< HEAD
import { buildJsonSchemas } from 'fastify-zod'
import { z } from 'zod'
=======
/*
import { buildJsonSchemas } from 'fastify-zod';
import { z } from 'zod';
>>>>>>> 5e4dc2ac219879f7c812a466b5ef6be50c3dc4dd

const fileSchema = z
  .object({
    name: z.string(),
    type: z.string(),
    size: z.number(),
  })
  .refine((file) => file.name && file.type && file.size, {
    message: 'Document must be a valid file object',
  })

export const userCore = {
  name: z
    .string({
      required_error: 'name is required',
      invalid_type_error: 'name must be a string',
    })
    .min(5, { message: 'Must be 5 or more characters long' })
    .max(255, { message: 'Must be 255 characters or less' }),
  celular: z
    .string({
      // trato como string, para evitar problemas com -
      required_error: 'celular is required',
      invalid_type_error: 'celular must be a string',
    })
    .refine((val) => /^[0-9]+$/.test(val), {
      // /^[0-9]+$ permite apenas números
      message: 'celular must be a valid number',
    }),
  password: z
    .string({
      required_error: 'password is required',
      invalid_type_error: 'password must be a string',
    })
    .min(8, { message: 'Must be 8 or more characters long' })
    .max(255, { message: 'Must be 255 characters or less' }),
  email: z
    .string({
      required_error: 'email is required',
      invalid_type_error: 'email must be a string',
    })
    .email({ message: 'Invalid email address' }),
  front_document: fileSchema,
  back_document: fileSchema,
  document_type: z
    .string({
      required_error: 'document_type is required',
      invalid_type_error: 'document_type must be a string',
    })
    .refine((val) => ['RG', 'CNH', 'Passaport'].includes(val), {
      message: 'document_type must be RG, CNH or Passaport',
    }),
  checked: z.boolean({
    required_error: 'checked is required',
    invalid_type_error: 'checked must be a boolean',
  }),
}

export const createUserBodySchema = z.object({ ...userCore }).strict()

export const updateUserBodySchema = z.object({ ...userCore }).strict()

export const updateUserService = z
  .object({ id: z.number(), ...userCore })
  .strict()

export const UserResponseSchema = z
  .object({
    id: z.number(),
    ...userCore,
  })
  .strict()

export const paramsIdSchema = z
  .object({
    id: z.string().transform(Number),
  })
  .strict()

export type CreateUserInput = z.infer<typeof createUserBodySchema>
export type UserOutput = z.infer<typeof UserResponseSchema>
export type ParamsIdInput = z.infer<typeof paramsIdSchema>
export type UpdateUserService = z.infer<typeof updateUserService>

export const { schemas: userSchemas, $ref } = buildJsonSchemas(
  {
    createUserBodySchema,
    UserResponseSchema,
    paramsIdSchema,
    updateUserService,
  },
<<<<<<< HEAD
  { $id: 'userSchemas' },
)
=======
  { $id: 'userSchemas' }
);
*/
>>>>>>> 5e4dc2ac219879f7c812a466b5ef6be50c3dc4dd
