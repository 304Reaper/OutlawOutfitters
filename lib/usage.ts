import crypto from 'node:crypto';
import { cookies } from 'next/headers';

export type UsageState = {
  freeUsed: number;
  paidUses: number;
  weeklyUntil: number;
  redeemed: string[];
};

const COOKIE_NAME = 'tea_usage';
const FREE_LIMIT = 2;
const runtimeFallbackSecret = crypto.randomBytes(32).toString('base64url');

function secret() {
  return process.env.COOKIE_SECRET || runtimeFallbackSecret;
}

function sign(payload: string) {
  return crypto.createHmac('sha256', secret()).update(payload).digest('base64url');
}

function encode(state: UsageState) {
  const payload = Buffer.from(JSON.stringify(state)).toString('base64url');
  return `${payload}.${sign(payload)}`;
}

function decode(value?: string): UsageState | null {
  if (!value) return null;
  const [payload, mac] = value.split('.');
  if (!payload || !mac || sign(payload) !== mac) return null;
  try {
    const parsed = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as UsageState;
    return {
      freeUsed: Number.isFinite(parsed.freeUsed) ? parsed.freeUsed : 0,
      paidUses: Number.isFinite(parsed.paidUses) ? parsed.paidUses : 0,
      weeklyUntil: Number.isFinite(parsed.weeklyUntil) ? parsed.weeklyUntil : 0,
      redeemed: Array.isArray(parsed.redeemed) ? parsed.redeemed.filter(Boolean) : [],
    };
  } catch {
    return null;
  }
}

export async function readUsage() {
  const store = await cookies();
  return decode(store.get(COOKIE_NAME)?.value) ?? { freeUsed: 0, paidUses: 0, weeklyUntil: 0, redeemed: [] };
}

export async function writeUsage(state: UsageState) {
  const store = await cookies();
  store.set(COOKIE_NAME, encode(state), {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 60 * 60 * 24 * 365,
  });
}

export function statusFor(state: UsageState) {
  const weeklyActive = state.weeklyUntil > Date.now();
  return {
    remainingFree: Math.max(0, FREE_LIMIT - state.freeUsed),
    paidUses: state.paidUses,
    weeklyActive,
    limitReached: !weeklyActive && state.paidUses <= 0 && state.freeUsed >= FREE_LIMIT,
  };
}

export function consumeUse(state: UsageState) {
  if (state.weeklyUntil > Date.now()) return { ok: true, state };
  if (state.paidUses > 0) return { ok: true, state: { ...state, paidUses: state.paidUses - 1 } };
  if (state.freeUsed < FREE_LIMIT) return { ok: true, state: { ...state, freeUsed: state.freeUsed + 1 } };
  return { ok: false, state };
}

export function codesFor(tier: 'ENTRY' | 'PACK' | 'WEEKLY') {
  return (process.env[`UNLOCK_CODES_${tier}`] || '')
    .split(',')
    .map((code) => code.trim().toUpperCase())
    .filter(Boolean);
}
