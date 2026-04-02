export const errorResponse = ({
  message = "error",
  status = 400,
  extra = undefined,
}) => {
  const error = new Error(
    typeof message === "string" ? message : message?.message || "error ",
  );
  error.status = status;
  error.extra = extra;

  throw error;
};

export const badRequestException = ({
  message = "bad Request error",
  extra = undefined,
}) => {
  return errorResponse({ message, status: 400, extra });
};

export const conflictException = ({
  message = "conflictException error",
  extra = undefined,
}) => {
  return errorResponse({ message, status: 409, extra });
};

export const unAuthorizedException = (
    {
     message = "unauthorized exception Error" ,
     extra = undefined   
    }
)=>{
    return errorResponse({message , status : 401 , extra })
} 

export const notFoundException = ({
    message = "NOT FOUND exceptionError" , 
    extra = undefined
})=>
{
    return errorResponse({message , status : 404 , extra})
}

export const forbiddenException = ({
    message = "forbiddenException error",
    extra = undefined
})=>{

    return errorResponse({message , status: 403 ,extra})
}


export const globalErrorHanler = (error , req , res , next)=>
    {
        const status = error.status || 500
        return res.status(status).json({message :error.message , stack : error.stack , status})
    }