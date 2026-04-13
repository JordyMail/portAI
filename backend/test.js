import dotenv from 'dotenv';
import { GoogleGenerativeAI } from '@google/generative-ai';

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function test() {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-pro' });
    const result = await model.generateContent('Halo, perkenalkan diri kamu!');
    const response = await result.response;
    console.log('Success! Response:', response.text());
  } catch (error) {
    console.error('Error:', error.message);
  }
}

test();