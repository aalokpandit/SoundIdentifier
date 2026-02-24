import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const audioFile = formData.get('audio') as Blob;

    if (!audioFile) {
      return NextResponse.json({ error: 'No audio file provided' }, { status: 400 });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: 'GEMINI_API_KEY is not set' }, { status: 500 });
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: 'gemini-flash-latest' });

    const arrayBuffer = await audioFile.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const base64Audio = buffer.toString('base64');

    const prompt = `
      Listen to this audio clip. It is a human imitating an animal sound.
      Identify the animal being imitated.
      Return a JSON object with the following fields:
      - "name": The common name of the animal.
      - "description": A short, fun description of the animal and the sound it makes (1-2 sentences).
      - "searchQuery": A specific search query to find a high-quality audio recording of this animal's real sound on a site like Freesound or YouTube (e.g., "lion roar sound effect").
    `;

    const result = await model.generateContent([
      prompt,
      {
        inlineData: {
          mimeType: audioFile.type || 'audio/webm',
          data: base64Audio
        }
      }
    ]);

    const response = await result.response;
    const text = response.text();
    
    // Clean up the response to ensure valid JSON (remove markdown code blocks if present)
    const jsonString = text.replace(/```json|```/g, '').trim();
    
    try {
      const data = JSON.parse(jsonString);
      return NextResponse.json(data);
    } catch (parseError) {
      console.error('Error parsing JSON from Gemini:', text);
      return NextResponse.json({ error: 'Failed to parse AI response' }, { status: 500 });
    }

  } catch (error) {
    console.error('Error identifying sound:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
