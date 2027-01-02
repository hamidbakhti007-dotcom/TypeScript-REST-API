import * as z from 'zod' ;

 export const createContactSchema = z.object({
   firstName: z.string().min(1, 'first name is required'),
   lastName: z.string().min(1, 'last name is required'),
   email: z.email('invalid email address'),
  phone: z.string().optional(),
  adrees: z.string().optional(),
});
 
export const updateContactSchema = createContactSchema.partial();

export type CreateContactInput = z.infer<typeof createContactSchema>;
export type UpdateContactInput = z.infer<typeof updateContactSchema>;