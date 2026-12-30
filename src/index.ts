import express from 'express';
import type { Request , Response } from 'express';

const app = express();

app.get('/',(req: Request, res:Response)=>{
 return res.send('Hello form express')
});


const PORT = 5000;

app.listen(PORT , ()=> {
 console.log(`server is running on http://localhost:${PORT}`)
});