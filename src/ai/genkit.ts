'use server';

import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/google-genai';
import {prod} from 'genkit/tools';

// Note: For this to work, you will have to add a `GEMINI_API_KEY` environment
// variable.
//
// You can do this by creating a `.env.local` file in the root of your
// project and adding the following line:
//
// GEMINI_API_KEY="YOUR_API_KEY"
//
// You can get an API key from Google's AI Studio:
// https://aistudio.google.com/app/apikey
let apiKey: string | undefined = undefined;
if (prod || process.env.NODE_ENV === 'development') {
  apiKey = process.env.GEMINI_API_KEY;
}

console.log('Using Gemini API Key:', apiKey);

export const ai = genkit({
  plugins: [googleAI({apiKey})],
});
