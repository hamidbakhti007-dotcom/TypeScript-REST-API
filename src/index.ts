import express from 'express';
import type { Request , Response } from 'express';
import contactRoutes from './modules/contacts/contact.routes.js';

const app = express();

app.use(express.json());

app.use('/api/contact',contactRoutes);

app.get('/',(req: Request, res:Response)=>{
 return res.send('Hello form express')
});


const PORT = 5000;

app.listen(PORT , ()=> {
 console.log(`server is running on http://localhost:${PORT}`)
});