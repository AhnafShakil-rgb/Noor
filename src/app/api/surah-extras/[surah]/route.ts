import { getSurah } from '@/lib/data';
import { NextResponse } from 'next/server';

export const runtime = 'nodejs';
export const dynamic = 'force-static';

export function generateStaticParams() {
  return Array.from({ length: 114 }, (_, i) => ({ surah: String(i + 1) }));
}

export async function GET(_req: Request, ctx: { params: Promise<{ surah: string }> }) {
  const s = getSurah(Number((await ctx.params).surah));
  if (!s) return NextResponse.json({ error: 'Surah not found' }, { status: 404 });
  const out: Record<number, { wbw: { ar: string; en: string }[]; tafsir: string }> = {};
  for (const a of s.ayahs) out[a.n] = { wbw: a.wbw, tafsir: a.tafsir };
  return NextResponse.json(out, { headers: { 'Cache-Control': 'public, max-age=86400' } });
}
