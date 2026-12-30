import { Router , type Request, type Response } from "express";
import contactController from "./contact.controller";


const router = Router();

router.get('/',(req:Request,res:Response)=>{
  return contactController.list(req,res);
});


export default router;