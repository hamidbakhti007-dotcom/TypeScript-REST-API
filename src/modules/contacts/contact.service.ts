import { db } from "../../prisma/db.js";
import type { CreateContactInput } from "./contact.schema.js";

class ContactService {
  async list(userId: number) {
    return db.orm.public.Contact.where({ userId }).all();
  }
   
  async  get(id:number, userId:number){
   return db.orm.public.Contact.where({id , userId}).first();
  }

 async create(data: CreateContactInput, userId: number) {
  return db.orm.public.Contact.create({
    FirstName: data.firstName,
    LastName: data.lastName,
    Email: data.email,
    phone: data.phone ?? null,
    adrees: data.adrees ?? null,
    userId,
  });
}
}




export default new ContactService();
