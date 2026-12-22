import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'edge';

export function GET(req: NextRequest) {
  const target = new URL(req.url);
  target.pathname = '/api/v1/card/contribution';
  return NextResponse.redirect(target, 308);
}
