import { Router , type Request, type Response } from "express";
import contactController from "./contact.controller";


const router = Router();
// get all route
router.get('/',(req:Request,res:Response)=>{
  return contactController.list(req,res);
});
// get by ID route
router.get('/:id',(req:Request,res:Response)=>{
  return contactController.get(req,res);
});
//post route//
router.post('/',(req:Request,res:Response)=>{
  return contactController.create(req,res);
});
 // update route //
router.patch('/:id',(req:Request,res:Response)=>{
  return contactController.update(req,res);
});
// delete route //
router.delete('/:id',(req:Request,res:Response)=>{
  return contactController.delete(req,res);
});


 

export default router;