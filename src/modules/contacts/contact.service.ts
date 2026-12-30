import { db } from "../../prisma/db.js";

class ContactService {
  async list(userId: number) {
    return db.orm.public.Contact.where({ userId }).all();
  }
   
  async  get(id:number, userId:number){
   return db.orm.public.Contact.where({id , userId}).first();
  }
  
}




export default new ContactService();
