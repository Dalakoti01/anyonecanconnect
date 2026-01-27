// src/lib/getUserIdFromRequest.js
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import { getToken } from "next-auth/jwt";

export async function getUserIdFromRequest(request) {
  try {
    /* ---------- 1. Try NextAuth (Google login) ---------- */
    if (request) {
      const sessionToken = await getToken({
        req: request,
        secret: process.env.NEXTAUTH_SECRET,
      });

      if (sessionToken?._id) {
        return sessionToken._id;
      }
    }

    /* ---------- 2. Try custom JWT (email/password login) ---------- */
    const cookieStore = await cookies();
    const customToken = cookieStore.get("token")?.value;

    if (customToken) {
      const decoded = jwt.verify(customToken, process.env.SECRET_KEY);
      return decoded?.userId || null;
    }

    return null;
  } catch (err) {
    console.error("Auth error:", err.message);
    return null;
  }
}
