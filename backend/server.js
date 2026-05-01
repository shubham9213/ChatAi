import express from "express";
import cors from "cors";
import fetch from "node-fetch";
import "dotenv/config";
import mongoose from "mongoose";
import route from "./routes/chat.js";

const app=express();

app.use(express.json());
app.use(cors());
app.use("/",route);
const connect=async()=>{
    try{
        await mongoose.connect(process.env.MONGO_URL);
        console.log("connscion estalsih");
    }catch(e){
        console.log(e);
    }
}
  connect()

// app.post("/test",async(request,resp)=>{
//     const option={
//         method:"POST",
//         headers:{
//             "Content-Type":"application/json",
//             "Authorization":`Bearer ${process.env.API_KEY}`
//         },
//         body:JSON.stringify({
//             inputs:"who are you"
//         })
//     }
//     try{
//         const data=await fetch("https://api-inference.huggingface.co/models/distilgpt2",option);
//         if (!data.ok) {
//   const errorText = await data.text();
//   console.log("API ERROR:", errorText);
//   return resp.status(500).send("API failed")
// }

//         const result=await data.json();
//         console.log(result);
//         resp.send(result);
//     } catch (error) {
//         console.error(error);
//         resp.status(500).send({ error: "An error occurred" });
//     }
// })
app.listen(5000,()=>{console.log("server is running on port 5000");
  

})