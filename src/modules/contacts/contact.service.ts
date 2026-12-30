import { db } from "../../prisma/db.js";

class ContactService {
  async list(userId: number) {
    return db.orm.public.Contact.where({ userId }).all();
  }
}

export default new ContactService();
