import { z } from 'zod'


const createUserDTOSchema = z.object({
  email: z.string().email(),
  profilePicture: z.string().optional().nullable(),
  password: z.string().min(6),
  phoneNumber: z.string().min(11),
  fullName: z.string().min(6)
})

type CreateUserDTO = z.infer<typeof createUserDTOSchema>

export { createUserDTOSchema, type CreateUserDTO }
