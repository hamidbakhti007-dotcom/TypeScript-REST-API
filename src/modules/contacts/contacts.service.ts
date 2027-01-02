import { db } from "../../prisma/db.js";
import type { CreateContactInput, UpdateContactInput } from "./contacts.schema.js";

class ContactsService {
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

 async update(id: number, data: UpdateContactInput, userId: number) {
    // Remove undefined fields
    const updateData = Object.fromEntries(
      Object.entries({
        FirstName: data.firstName,
        LastName: data.lastName,
        Email: data.email,
        phone: data.phone,
        adrees: data.adrees,
      }).filter(([, value]) => value !== undefined),
    );

    const existingContact = await this.get(id, userId);

    if (!existingContact) {
      return null;
    }

  return db.orm.public.Contact
  .where({ id, userId })
  .updateFirst(updateData);
   
  }

 // delete method //
  async delete(id:number, userId:number){
    // Exist validation //
     const existingContact = await this.get(id, userId);

    if (!existingContact) {
      return null;
    }
    // // //
     return db.orm.public.Contact.where({ id, userId }).deleteFirst();
  }
}



export default new ContactsService();
