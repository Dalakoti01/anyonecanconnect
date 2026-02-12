import { NextResponse } from "next/server";
import { jwtVerify } from "jose";

const secret = new TextEncoder().encode(process.env.SECRET_KEY);

export async function middleware(request) {
  const token = request.cookies.get("token")?.value;
  const pathname = request.nextUrl.pathname;

  console.log("🛡 Middleware:", pathname, "Token:", !!token);

  // 1️⃣ Protect routes if NOT logged in
  if (
    !token &&
    (pathname.startsWith("/client") || pathname.startsWith("/freelancer"))
  ) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // 2️⃣ Verify token (EDGE SAFE)
  if (token) {
    let payload;

    try {
      const { payload: decoded } = await jwtVerify(token, secret);
      payload = decoded;
      console.log("✅ Token verified:", payload);
    } catch (err) {
      console.log("❌ Invalid token (edge-safe verify failed)");
      return NextResponse.redirect(new URL("/login", request.url));
    }

    const role = payload.role;

    // 🔥 NEW: Root route redirect based on role
    if (pathname === "/") {
      if (role === "freelancer") {
        return NextResponse.redirect(
          new URL("/freelancer/freelancersHome", request.url)
        );
      }

      if (role === "client") {
        return NextResponse.redirect(
          new URL("/client/dashboard", request.url)
        );
      }
    }

    // 3️⃣ Role-based isolation
    if (role === "client" && pathname.startsWith("/freelancer")) {
      return NextResponse.redirect(
        new URL("/client/dashboard", request.url)
      );
    }

    if (role === "freelancer" && pathname.startsWith("/client")) {
      return NextResponse.redirect(
        new URL("/freelancer/freelancersHome", request.url)
      );
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/",
    "/client/:path*",
    "/freelancer/:path*",
  ],
};
