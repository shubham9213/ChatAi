import "dotenv/config";
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI=new GoogleGenerativeAI(process.env.API_KEY);

export const generateReply = async (userMessage) => {
  try {
    const result = await model.generateContent(userMessage);
    const response = await result.response;
    const text = response.text();
    return text;
  } catch (e) {
    console.log("AI Error:", e);
    throw e;
  }
};