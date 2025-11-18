import { Injectable } from '@angular/core';
import { GoogleGenAI, GenerateContentResponse, Type } from '@google/genai';
import { NewsItem } from '../models/data.models';

export interface PostAnalysis {
  sentiment: 'Pozitivan' | 'Negativan' | 'Neutralan';
  summary: string;
}

export interface NewsResponse {
  news: NewsItem[];
  sources: any[]; // Type for grounding chunks
}


@Injectable({ providedIn: 'root' })
export class GeminiService {
  private ai: GoogleGenAI | null = null;

  constructor() {
    // It's assumed process.env.API_KEY is available in the execution environment
    const apiKey = process.env.API_KEY;
    if (apiKey) {
      this.ai = new GoogleGenAI({ apiKey });
    } else {
      console.error('API_KEY environment variable not found.');
    }
  }

  async analyzePost(postText: string): Promise<PostAnalysis | null> {
    if (!this.ai || !postText.trim()) {
      return null;
    }

    try {
      const response: GenerateContentResponse = await this.ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `Analyze the sentiment of the following community post from Zenica, Bosnia and Herzegovina. The post is in Bosnian/Croatian/Serbian. Classify it as 'Pozitivan', 'Negativan', or 'Neutralan' and provide a one-sentence summary in Bosnian. Post: "${postText}"`,
        config: {
            responseMimeType: 'application/json',
            responseSchema: {
                type: Type.OBJECT,
                properties: {
                    sentiment: {
                        type: Type.STRING,
                        description: 'The sentiment of the post.',
                        enum: ['Pozitivan', 'Negativan', 'Neutralan']
                    },
                    summary: {
                        type: Type.STRING,
                        description: 'A short summary of the post in Bosnian.'
                    }
                },
                required: ['sentiment', 'summary']
            }
        }
      });

      const jsonString = response.text.trim();
      const result: PostAnalysis = JSON.parse(jsonString);
      return result;

    } catch (error) {
      console.error('Error analyzing post with Gemini:', error);
      return { sentiment: 'Neutralan', summary: 'Analiza nije uspjela.' };
    }
  }

  async getLatestZenicaNews(): Promise<NewsResponse> {
    if (!this.ai) {
      throw new Error('Gemini AI not initialized.');
    }

    try {
      const response: GenerateContentResponse = await this.ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `Fetch the 5 latest news articles from Zenica, Bosnia and Herzegovina. 
                   Prioritize news from the following portals: zenicablog.com, 072info.com, and zenit.ba.
                   Format the entire response as a single, raw JSON object. The object must have a key named "articles" which is an array of objects.
                   Each object in the "articles" array must have the following string properties: "title", "summary", "body", "imageUrl".
                   Do not include any text, markdown, or commentary outside of the JSON object. All text content within the JSON must be in Bosnian.
                   Ensure the imageUrl is a valid, publicly accessible URL to an appropriate image. If no image is found, use a placeholder like 'https://picsum.photos/seed/zenica/400/300'.`,
        config: {
          tools: [{ googleSearch: {} }],
        }
      });
      
      const jsonString = response.text.trim();
      // Clean potential markdown code fences
      const cleanedJsonString = jsonString.replace(/^```json\n?/, '').replace(/\n?```$/, '');
      const parsedJson = JSON.parse(cleanedJsonString);
      
      const news: NewsItem[] = parsedJson.articles.map((article: any, index: number) => ({
        ...article,
        id: new Date().getTime().toString() + index,
        timestamp: Date.now() - (index * 3600000) // Simulate slightly different timestamps
      }));
      
      const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];

      return { news, sources };

    } catch (error) {
      console.error('Error fetching or parsing news from Gemini:', error);
      throw new Error('Failed to fetch news from Gemini API.');
    }
  }
}