import { z } from 'zod'


const createUserDTOSchema = z.object({
  email: z.string().email(),
  profilePicture: z.string().optional().nullable(),
  password: z.string(),
  phoneNumber: z.string(),
  fullName: z.string()
})

// A trativa de erro será feita no use-cases

type CreateUserDTO = z.infer<typeof createUserDTOSchema>

export { createUserDTOSchema, type CreateUserDTO }
