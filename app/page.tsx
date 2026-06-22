import Link from 'next/link';

const disclaimer = 'Truth Exposed AI is for entertainment, reflection, and informational purposes only. It does not prove whether someone is lying and should not be used for legal, medical, law enforcement, employment, relationship safety, or employment decisions.';

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-4xl flex-col px-5 py-10">
      <section className="card my-auto rounded-3xl p-7 sm:p-10">
        <p className="mb-3 text-sm font-bold uppercase tracking-[0.35em] text-red-400">AI pattern check</p>
        <h1 className="text-5xl font-black tracking-tight sm:text-7xl">Truth Exposed AI</h1>
        <p className="mt-5 max-w-2xl text-lg text-red-100/85">
          Drop in a story, claim, or confusing message. Get a blunt consistency analysis, red flags, missing context, and follow-up questions.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link className="rounded-full bg-red-600 px-6 py-4 text-center font-black shadow-[0_0_30px_rgba(220,38,38,.45)]" href="/app">Analyze now</Link>
          <Link className="rounded-full border border-red-400/40 px-6 py-4 text-center font-bold" href="/unlock">Unlock more uses</Link>
        </div>
        <p id="disclaimer" className="mt-8 text-sm leading-6 text-red-100/65">{disclaimer}</p>
      </section>
      <footer className="flex flex-wrap justify-center gap-4 py-8 text-sm text-red-100/70">
        <Link href="/support">Support</Link><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link><a href="#disclaimer">Disclaimer</a>
      </footer>
    </main>
  );
}
