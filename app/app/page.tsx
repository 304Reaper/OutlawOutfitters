'use client';

import Link from 'next/link';
import { useState } from 'react';

type Result = {
  truthLikelihood: string;
  redFlags: string[];
  consistencyIssues: string[];
  emotionalManipulationIndicators: string[];
  missingContext: string[];
  followUpQuestions: string[];
  bluntFinalSummary: string;
  usage?: { remainingFree: number; paidUses: number; weeklyActive: boolean; limitReached: boolean };
};

export default function AppPage() {
  const [text, setText] = useState('');
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function analyze() {
    setLoading(true);
    setError('');
    setResult(null);
    const response = await fetch('/api/analyze', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ text }),
    });
    const data = await response.json();
    setLoading(false);
    if (!response.ok) {
      setError(data.error || 'Analysis failed.');
      if (data.usage) setResult({ truthLikelihood: '', redFlags: [], consistencyIssues: [], emotionalManipulationIndicators: [], missingContext: [], followUpQuestions: [], bluntFinalSummary: '', usage: data.usage });
      return;
    }
    setResult(data);
  }

  const usage = result?.usage;

  return (
    <main className="mx-auto min-h-screen max-w-3xl px-5 py-8">
      <Link className="text-sm text-red-200/70" href="/">← Home</Link>
      <h1 className="mt-6 text-4xl font-black">Truth Exposed AI</h1>
      <p className="mt-2 text-red-100/70">Paste the exact statement, story, or question. The server enforces usage limits.</p>
      <section className="card mt-6 rounded-3xl p-5">
        <textarea className="min-h-64 w-full rounded-2xl border border-red-400/25 bg-black/70 p-4 text-base outline-none focus:border-red-400" value={text} onChange={(event) => setText(event.target.value)} placeholder="Enter the situation or statement..." />
        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <button className="rounded-full bg-red-600 px-6 py-3 font-black disabled:opacity-50" disabled={loading || text.trim().length < 3} onClick={analyze}>{loading ? 'Analyzing...' : 'Analyze'}</button>
          {usage && <p className="text-sm text-red-100/70">Free tries left: {usage.remainingFree} · Paid uses: {usage.paidUses} {usage.weeklyActive ? '· Weekly active' : ''}</p>}
        </div>
        {error && <p className="mt-4 rounded-xl border border-red-400/30 bg-red-950/40 p-3 text-red-100">{error}</p>}
        {usage?.limitReached && <Link className="mt-4 inline-block rounded-full border border-red-300/40 px-5 py-3 font-bold" href="/unlock">Unlock more analyses</Link>}
      </section>
      {result?.bluntFinalSummary && <section className="card mt-6 rounded-3xl p-5"><h2 className="text-2xl font-black">Result</h2><p className="mt-3 font-bold text-red-200">Truth likelihood: {result.truthLikelihood}</p>{(['redFlags','consistencyIssues','emotionalManipulationIndicators','missingContext','followUpQuestions'] as const).map((key) => <div key={key} className="mt-4"><h3 className="font-bold capitalize">{key.replace(/([A-Z])/g, ' $1')}</h3><ul className="list-disc pl-5 text-red-100/80">{result[key].map((item) => <li key={item}>{item}</li>)}</ul></div>)}<p className="mt-5 rounded-2xl bg-red-950/50 p-4 font-bold">{result.bluntFinalSummary}</p></section>}
    </main>
  );
}
