import connectDB from "./DB/connection.js"
import { authRouter, userRouter } from "./modules/index.js"
import { globalErrorHanler, notFoundException } from "./utils/response/error.response.js"


export const bootstrap = async (app , express)=>
{
    app.use(express.json())
    await connectDB()
    app.use("/auth",authRouter)
    app.use("/user",userRouter)
    
    app.all("/*dummy",(req,res)=>{

       throw notFoundException({message :"kk"})

    })

    app.use(globalErrorHanler)
}                                           