import { codesFor, readUsage, statusFor, writeUsage } from '@/lib/usage';

type Tier = 'ENTRY' | 'PACK' | 'WEEKLY';

function tierFor(code: string): Tier | null {
  for (const tier of ['ENTRY', 'PACK', 'WEEKLY'] as Tier[]) {
    if (codesFor(tier).includes(code)) return tier;
  }
  return null;
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const code = typeof body.code === 'string' ? body.code.trim().toUpperCase() : '';
  if (!code) return Response.json({ error: 'Unlock code is required.' }, { status: 400 });

  const tier = tierFor(code);
  if (!tier) return Response.json({ error: 'Invalid unlock code.' }, { status: 400 });

  const usage = await readUsage();
  if (usage.redeemed.includes(code)) return Response.json({ error: 'This browser already redeemed that code.' }, { status: 409 });

  const next = { ...usage, redeemed: [...usage.redeemed, code] };
  if (tier === 'ENTRY') next.paidUses += 1;
  if (tier === 'PACK') next.paidUses += 10;
  if (tier === 'WEEKLY') next.weeklyUntil = Date.now() + 7 * 24 * 60 * 60 * 1000;

  await writeUsage(next);
  return Response.json({ ok: true, tier, usage: statusFor(next), note: 'MVP env-code redemption prevents reuse only inside this signed browser cookie. Use a database for global one-time codes.' });
}
