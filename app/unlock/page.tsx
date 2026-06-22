'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function UnlockPage() {
  const [code, setCode] = useState('');
  const [message, setMessage] = useState('');

  async function redeem() {
    const response = await fetch('/api/redeem', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ code }) });
    const data = await response.json();
    setMessage(response.ok ? `Unlocked ${data.tier}.` : data.error || 'Redeem failed.');
  }

  return <main className="mx-auto min-h-screen max-w-xl px-5 py-10"><Link href="/app" className="text-red-200/70">← Back</Link><section className="card mt-8 rounded-3xl p-6"><h1 className="text-4xl font-black">Unlock Truth Exposed AI</h1><p className="mt-3 text-red-100/70">Enter a manual code. ENTRY adds 1 use, PACK adds 10 uses, WEEKLY unlocks 7 days on this browser/device.</p><input className="mt-6 w-full rounded-2xl border border-red-400/25 bg-black/70 p-4 uppercase outline-none" value={code} onChange={(event) => setCode(event.target.value)} placeholder="UNLOCK CODE" /><button onClick={redeem} className="mt-4 rounded-full bg-red-600 px-6 py-3 font-black">Redeem</button>{message && <p className="mt-4 text-red-100">{message}</p>}</section></main>;
}
