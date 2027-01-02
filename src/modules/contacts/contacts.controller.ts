import { success } from "zod";
import { createContactSchema, updateContactSchema } from "./contacts.schema.js";
import contactsService from "./contacts.service.js";
import type { Request, Response } from "express";
import { error } from "node:console";

type  ContactsServiceType = typeof contactsService;

// until auth is implemented
const TEMP_USER_ID = 1;

class ContactsController{
constructor(private contactsService: ContactsServiceType){}

 async list(req:Request, res:Response){

  const contact = await this.contactsService.list(TEMP_USER_ID);
  
  return res.status(200).json({success:true, data:contact});
 }
 
 // ge by ID//

 async get(req:Request , res:Response){
   // api/contacts/:id
     const {id} = req.params;
     const contactId = Number(id);

     if(isNaN(contactId)){
      return res
      .status(400)
      .json({succus:false, message:'invalid contact id '});
     }
     const contact = await this.contactsService.get(contactId, TEMP_USER_ID);

     if(!contact){
      return res.status(400).json({success:false,massage:'contact not found'})
     }

     return res.status(200).json({success:true, data: contact});
  }

  // create method //

   async create(req: Request, res: Response) {
  const validation = createContactSchema.safeParse(req.body);

  if (!validation.success) {
    return res.status(400).json({
      success: false,
      message: 'validation fails',
      error: validation.error.issues,
    });
  }

  const contact = await this.contactsService.create(validation.data, TEMP_USER_ID);

  return res.status(201).json({ success: true, data: contact });
}
 // udate method //
   async update(req:Request , res:Response){
   // api/contacts/:id
     const {id} = req.params;
     const contactId = Number(id);

     if(isNaN(contactId)){
      return res
      .status(400)
      .json({succus:false, message:'invalid contact id '});
     }
       const validation = updateContactSchema.safeParse(req.body);

  if (!validation.success) {
    return res.status(400).json({
      success: false,
      message: 'validation fails',
      error: validation.error.issues,
    });
  }

  const contact = await this.contactsService.update(contactId, validation.data, TEMP_USER_ID);
     if(!contact){
      return res.status(400).json({success:false,massage:'contact not found'})
     }

     return res.status(200).json({success:true, data: contact});
  }

  // delete method //
   async delete(req:Request , res:Response){
   // api/contacts/:id
     const {id} = req.params;
     const contactId = Number(id);

     if(isNaN(contactId)){
      return res
      .status(400)
      .json({succus:false, message:'invalid contact id '});
     }
     const result = await this.contactsService.delete(contactId, TEMP_USER_ID);

     if(!result){
      return res.status(400).json({success:false,massage:'contact not found'})
     }

     return res.status(204).json({success:true, });
  }
}

export default new ContactsController(contactsService);