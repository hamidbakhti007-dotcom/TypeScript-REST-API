import * as z from 'zod' ;

 export const createContactSchema = z.object({
  FirstName: z.string().min(1, 'first name is required'),
  LastName: z.string().min(1, 'last name is required'),
  Email: z.email('invalid email address'),
  phone: z.string().optional(),
  adrees: z.string().optional(),
});

export type createContactIput = z.infer<typeof createContactSchema>;