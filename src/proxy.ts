import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/authActions";

export async function proxy(req: NextRequest) {
  const session = await getCurrentUser();
  const { pathname, search } = req.nextUrl;
  const isAuthPage = pathname === "/signin" || pathname === "/signup";

  // logged in users don't need the signin and signup pages
  if (isAuthPage && session) {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }

  if (!isAuthPage && !session) {
    const url = new URL("/signin", req.url);
    url.searchParams.set("toast", "auth");
    url.searchParams.set("redirect", pathname + search);
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/signin", "/signup"],
};
