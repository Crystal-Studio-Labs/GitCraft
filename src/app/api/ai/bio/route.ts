import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { role = 'Software Engineer', tone = 'professional', techStack = [], customPrompt = '', userApiKey } = body;

    const apiKey = userApiKey || process.env.GEMINI_API_KEY;

    if (apiKey) {
      const genAI = new GoogleGenerativeAI(apiKey);
      const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
      const prompt = `Write a compelling GitHub profile "About Me" bio in Markdown format for a ${role}. 
Tone: ${tone}. 
Key Technologies: ${techStack.join(', ') || 'TypeScript, React, Node.js'}. 
${customPrompt ? `Additional instructions: ${customPrompt}` : ''}
Provide only the raw markdown bullet points and introductory text, formatted nicely with relevant emojis. Keep it under 15 lines.`;

      const result = await model.generateContent(prompt);
      const text = result.response.text();

      if (text) {
        return NextResponse.json({ bio: text });
      }
    }

    // Default intelligent bio fallback if API key is not supplied
    const techList = techStack.length > 0 ? techStack.slice(0, 5).join(', ') : 'modern web technologies and open source';
    const fallbackBio = `👋 **Hi there! I am a ${role}**

I build high-performance software with a focus on ${techList}. Passionate about clean code architecture, user experience, and developer productivity tools.

- 🔭 **Currently working on**: Next-generation web applications
- 🌱 **Learning & Exploring**: Edge computing and distributed systems
- 💬 **Ask me about**: ${techStack[0] || 'Frontend development'}, software design patterns, and open source
- ⚡ **Fun fact**: I love turning coffee into clean, testable code!`;

    return NextResponse.json({ bio: fallbackBio });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to generate bio' }, { status: 500 });
  }
}
