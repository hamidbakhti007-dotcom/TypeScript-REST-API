import contactService from "./contact.service.js";
import type { Request, Response } from "express";

type  ContactServiceType = typeof contactService;

// until auth is implemented
const TEMP_USER_ID = 1;

class ContactController{
constructor(private contacService: ContactServiceType){}

 async list(req:Request, res:Response){

  const contact = await this.contacService.list(TEMP_USER_ID);
  
  return res.status(200).json({success:true, data:contact});
 }
 
 async get(req:Request , res:Response){
   // api/contact/id 
     const {id} = req.params;
     const contactId = Number(id);

     if(isNaN(contactId)){
      return res
      .status(400)
      .json({succus:false, message:'invalid contact id '});
     }
     const contact = await this.contacService.get(contactId, TEMP_USER_ID);

     if(!contact){
      return res.status(400).json({success:false,massage:'contact not found'})
     }

     return res.status(200).json({success:true, data: contact});
  }

}

export default new ContactController(contactService);