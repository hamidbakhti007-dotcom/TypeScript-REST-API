import contactService from "./contact.service.js";
import type { Request, Response } from "express";

type  ContactServiceType = typeof contactService;

// until auth is implemented
const TEMP_USER_ID = 2;

class ContactController{
constructor(private contacService: ContactServiceType){}

 async list(req:Request, res:Response){

  const contact = await this.contacService.list(TEMP_USER_ID);
  
  return res.status(200).json({success:true, data:contact});
 }
}

export default new ContactController(contactService);