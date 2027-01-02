 export class AppError extends Error{
  constructor(message:string , statusCose : number = 500 ){
    super(message);
    this.name = this.constructor.name;
    Error.captureStackTrace(this, this.constructor);
  }
 }

 export class NoteFoundError extends AppError{
  constructor(message:string = 'Resource not found'){
    super(message, 404) ;
  }  
 }

 export class BadRequestError extends AppError{
  constructor(message:string = 'Bad Request'){
    super(message, 400) ;
  }  
 }