 export class AppError extends Error{
  constructor(message:string , statusCose : number = 500 ){
    super(message);
    this.name = this.constructor.name;
    Error.captureStackTrace(this, this.constructor);
  }
 }