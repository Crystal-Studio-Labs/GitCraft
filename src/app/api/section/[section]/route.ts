import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'edge';

export function GET(req: NextRequest, { params }: { params: { section: string } }) {
  const target = new URL(req.url);
  target.pathname = `/api/v1/section/${encodeURIComponent(params.section)}`;
  return NextResponse.redirect(target, 308);
}
