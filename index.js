import express from "express"
import dotenv from "dotenv"
import { bootstrap } from "./src/app.controller.js"
import { PORT } from "./config/config.service.js"
const app = express()

await bootstrap(app , express)
app.listen(PORT, ()=>{

    console.log(`server is running successfull ${PORT}`)


})