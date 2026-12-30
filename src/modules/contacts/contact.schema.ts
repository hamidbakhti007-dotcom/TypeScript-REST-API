import * as z from 'zod' ;


export const createContactSchema =  z.object({
  fristName : z.string().min(1,'first name is required'),
  lastName : z.string().min(1,'last name is required'),
  email: z.email('invalid email address'),
  phone : z.string().optional(),

 })


 export type createContactIput = z.infer<typeof createContactSchema>;