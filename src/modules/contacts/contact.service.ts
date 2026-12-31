import { db } from "../../prisma/db.js";
import type { createContactIput } from "./contact.schema.js";

class ContactService {
  async list(userId: number) {
    return db.orm.public.Contact.where({ userId }).all();
  }
   
  async  get(id:number, userId:number){
   return db.orm.public.Contact.where({id , userId}).first();
  }

 async create(data: createContactIput, userId: number) {
  return db.orm.public.Contact.create({
    ...data,
    phone: data.phone ?? null,
    adrees: data.adrees ?? null,
    userId,
  });
}
}




export default new ContactService();
