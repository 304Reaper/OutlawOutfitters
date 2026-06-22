import OpenAI from 'openai';
import { consumeUse, readUsage, statusFor, writeUsage } from '@/lib/usage';

const fallback = {
  truthLikelihood: 'Unknown — API key is not configured.',
  redFlags: ['Server is missing OPENAI_API_KEY.'],
  consistencyIssues: ['Analysis cannot run until the environment is configured.'],
  emotionalManipulationIndicators: [],
  missingContext: ['Add OPENAI_API_KEY in deployment settings.'],
  followUpQuestions: ['Has the production environment been configured?'],
  bluntFinalSummary: 'Configuration is incomplete. No user claim was judged.',
};

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const text = typeof body.text === 'string' ? body.text.trim() : '';
  if (!text) return Response.json({ error: 'Text is required.' }, { status: 400 });

  const usage = await readUsage();
  const consumed = consumeUse(usage);
  if (!consumed.ok) return Response.json({ error: 'Free limit reached.', usage: statusFor(usage) }, { status: 402 });

  if (!process.env.OPENAI_API_KEY) {
    await writeUsage(consumed.state);
    return Response.json({ ...fallback, usage: statusFor(consumed.state) }, { status: 200 });
  }

  try {
    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const completion = await openai.chat.completions.create({
      model: 'gpt-4.1-mini',
      response_format: { type: 'json_object' },
      messages: [
        { role: 'system', content: 'Return JSON only with keys: truthLikelihood string, redFlags string[], consistencyIssues string[], emotionalManipulationIndicators string[], missingContext string[], followUpQuestions string[], bluntFinalSummary string. Do not claim certainty. Include safety caveats when needed.' },
        { role: 'user', content: text.slice(0, 12000) },
      ],
    });

    const parsed = JSON.parse(completion.choices[0]?.message?.content || '{}');
    await writeUsage(consumed.state);
    return Response.json({ ...parsed, usage: statusFor(consumed.state) });
  } catch {
    return Response.json({ error: 'Analysis service is temporarily unavailable.', usage: statusFor(usage) }, { status: 503 });
  }
}
