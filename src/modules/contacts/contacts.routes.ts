import { Router , type Request, type Response } from "express";
import contactsController from "./contacts.controller.js";


const router = Router();
// get all route
router.get('/',(req:Request,res:Response)=>{
  return contactsController.list(req,res);
});
// get by ID route
router.get('/:id',(req:Request,res:Response)=>{
  return contactsController.get(req,res);
});
//post route//
router.post('/',(req:Request,res:Response)=>{
  return contactsController.create(req,res);
});
 // update route //
router.patch('/:id',(req:Request,res:Response)=>{
  return contactsController.update(req,res);
});
// delete route //
router.delete('/:id',(req:Request,res:Response)=>{
  return contactsController.delete(req,res);
});


 

export default router;