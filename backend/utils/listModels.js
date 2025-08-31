// listModels.js
import 'dotenv/config';
import { GoogleGenAI } from '@google/genai';


const API_KEY = process.env.GEMINI_API_KEY || 'AIzaSyBZGIxHwhzN4ZTD6R9Fkz2ztdHzDze9DDw';
console.log('Loaded GEMINI_API_KEY:', API_KEY);


if (!API_KEY) {
  console.error("ERROR: Please set your GEMINI_API_KEY environment variable in .env.");
  process.exit(1);
}
const genAI = new GoogleGenAI({ apiKey: API_KEY });

async function listAvailableModels() {
  try {
    // FIX HERE: Get the full response object first
    const listResponse = await genAI.models.list(); 
    
    // Then access the 'models' property from that response object
    // This is the most common pattern for this SDK
    const models = listResponse.models; 

    if (!models || models.length === 0) {
      console.log("No models found or models list is empty.");
      return;
    }

    console.log("Available models supporting generateContent:");
    for (const model of models) {
      if (model.supportedGenerationMethods?.includes('generateContent')) {
        console.log(`- ${model.name} (Display Name: ${model.displayName || 'N/A'}, Vision: ${model.name.includes('vision') || (model.supportedGenerationMethods.includes('generateContent') && model.name.includes('gemini') && (model.name.includes('flash') || model.name.includes('pro')))})`);
      }
    }
  } catch (error) {
    console.error('Error listing models:', error);
  }
}

listAvailableModels();

