import "dotenv/config";
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAi=new GoogleGenerativeAI({apikey:process.env.API_KEY});

const model=genAi.getGenerativeModel({model:"gemini-1/5-flash"});

const prompt="who is  our pm";
const Runs=async()=>{
     try {
    const result = await aiModel.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    console.log(text);
  } catch (e) {
    console.log(e);
  }
}
Runs()