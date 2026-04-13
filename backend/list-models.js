import dotenv from 'dotenv';
import { GoogleGenerativeAI } from '@google/generative-ai';

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function listModels() {
  try {
    console.log('Mencari model yang tersedia...\n');
    
    // Daftar model yang mungkin tersedia
    const modelsToTry = [
      'gemini-2.0-flash',
      'gemini-1.5-flash',
      'gemini-1.5-pro',
      'gemini-pro',
      'gemini-1.0-pro',
          'gemini-2.5-flash',      // Model terbaru (2025)
    'gemini-2.5-pro',        // Model pro terbaru
    'gemini-2.0-flash-exp',  // Experimental
    ];
    
    for (const modelName of modelsToTry) {
      try {
        const model = genAI.getGenerativeModel({ model: modelName });
        const result = await model.generateContent('Halo');
        await result.response;
        console.log(`✅ ${modelName} - TERSEDIA`);
      } catch (error) {
        console.log(`❌ ${modelName} - TIDAK TERSEDIA`);
      }
    }
  } catch (error) {
    console.error('Error:', error.message);
  }
}

listModels();