import { z } from "zod"

const dateRegex = /^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[012])\/\d{4}$/

const messageDTOSchema = z.object({
    message: z.string(),
    id: z.string().uuid(),
    date: z.string().regex(dateRegex, "Date must be in DD/MM/YYYY format").transform((val) => {
        const [day, month, year] = val.split('/')
        return new Date(`${year}-${month}-${day}`)
    })
})

type MessageDTO = z.infer<typeof messageDTOSchema>
export { messageDTOSchema, type MessageDTO }