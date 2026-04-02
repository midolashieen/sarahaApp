import mongoose from "mongoose";
import { DB_URI } from "../../config/config.service.js";



const connectDB = async ()=>{


    try {
        mongoose.connection.on("connected" , ()=>{
            console.log("MongoDb connected successfull")
        })
        mongoose.connect(DB_URI, 
            {
                serverSelectionTimeoutMS : 5000
            }
        )
    } catch (error) {
        if(error)
        {
            console.log("error connecting database" ,error)
        }
      
    }
}

export default connectDB
