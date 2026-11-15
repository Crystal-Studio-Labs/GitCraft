import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { role = 'Software Engineer', tone = 'professional', techStack = [] } = body;

    // Fallback bio generator (Gemini calls are now made client-side)
    const techList = techStack.length > 0 ? techStack.slice(0, 5).join(', ') : 'modern web technologies';
    const fallbackBio = `👋 **Hi there! I am a ${role}**

I build high-performance software with a focus on ${techList}. Passionate about clean code architecture, user experience, and developer productivity tools.

- 🔭 **Currently working on**: Next-generation web applications
- 🌱 **Learning & Exploring**: Edge computing and distributed systems
- 💬 **Ask me about**: ${techStack[0] || 'Frontend development'}, software design patterns
- ⚡ **Fun fact**: I love turning coffee into clean, testable code!`;

    return NextResponse.json({ bio: fallbackBio });
  } catch {
    return NextResponse.json({ error: 'Failed to generate bio' }, { status: 500 });
  }
}
