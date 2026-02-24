const { GoogleGenerativeAI } = require("@google/generative-ai");
require("dotenv").config({ path: ".env.local" });

async function listModels() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.error("GEMINI_API_KEY not found in .env.local");
    return;
  }
  
  // Try fetching models using basic fetch if SDK is being weird
  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`);
    const data = await response.json();
    console.log("Models from API:", JSON.stringify(data, null, 2));
  } catch (e) {
    console.error("Fetch error:", e.message);
  }
}

listModels();
