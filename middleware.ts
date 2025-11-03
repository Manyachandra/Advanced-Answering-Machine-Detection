import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export async function middleware(request: NextRequest) {
  // For now, basic auth check will be handled in the page
  // Better-Auth middleware integration can be added later if needed
  // This avoids Edge Runtime issues with dynamic code evaluation
  
  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*"],
};

