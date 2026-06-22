import { mkdirSync, writeFileSync } from 'node:fs';

mkdirSync('out', { recursive: true });
writeFileSync(
  'out/index.html',
  '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Truth Exposed AI</title><script>location.replace("https://truth-exposed-ai.vercel.app")</script><a href="https://truth-exposed-ai.vercel.app">Open Truth Exposed AI</a>\n'
);
