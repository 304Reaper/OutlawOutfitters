import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.outlaw.truthexposedai',
  appName: 'Truth Exposed AI',
  webDir: 'out',
  server: {
    url: 'https://truth-exposed-ai.vercel.app',
    cleartext: false
  }
};

export default config;
