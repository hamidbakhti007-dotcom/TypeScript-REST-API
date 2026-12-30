import contactService from "./contact.service";

type  ContactServiceType = typeof contactService;

class ContactController{
  constructor(private contacService: ContactServiceType){

  }
}

export default new ContactController(contactService);