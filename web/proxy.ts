import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Auth checks disabled — using mock data (no Supabase keys required yet).
// Re-enable by restoring the Supabase session check once .env.local is configured.
export function proxy(_request: NextRequest) {
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon\\.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
