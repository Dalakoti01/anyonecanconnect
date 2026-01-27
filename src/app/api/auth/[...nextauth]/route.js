// src/app/api/auth/[...nextauth]/route.js
import NextAuthImport from "next-auth";
const NextAuth = NextAuthImport.default || NextAuthImport;

import { authOptions } from "@/lib/authOptions";

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
