import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// In-memory store (Vercel serverless-এ প্রতি instance আলাদা — production-এ Upstash Redis ভালো)
const rateLimit = new Map<string, { count: number; reset: number }>();

const WINDOW_MS = 60_000; // 1 মিনিট
const MAX_REQUESTS = 5;   // মিনিটে সর্বোচ্চ ৫টি

function getClientIP(req: NextRequest): string {
  return (
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown"
  );
}

export function middleware(req: NextRequest) {
  const path = req.nextUrl.pathname;

  // শুধু checkout ও contact-এ রেট লিমিট
  if (path.startsWith("/checkout") || path.startsWith("/contact")) {
    const ip = getClientIP(req);
    const now = Date.now();
    const entry = rateLimit.get(ip);

    if (!entry || now > entry.reset) {
      rateLimit.set(ip, { count: 1, reset: now + WINDOW_MS });
    } else {
      entry.count++;
      if (entry.count > MAX_REQUESTS) {
        return new NextResponse(
          JSON.stringify({ error: "Too many requests. Please try again later." }),
          { status: 429, headers: { "Content-Type": "application/json" } }
        );
      }
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/checkout", "/contact"],
};