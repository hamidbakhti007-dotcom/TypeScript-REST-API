import express from 'express';
import type { Request , Response } from 'express';
import contactsRoutes from './modules/contacts/contacts.routes.js';

const app = express();

app.use(express.json());

app.use('/api/contacts',contactsRoutes);

app.get('/',(req: Request, res:Response)=>{
 return res.send('Hello form express')
});


const PORT = 5000;

app.listen(PORT , ()=> {
 console.log(`server is running on http://localhost:${PORT}`)
});