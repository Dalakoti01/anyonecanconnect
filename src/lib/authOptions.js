// src/lib/authOptions.js
import { createUserIfNotExists, getUserByEmail } from "@/lib/db";
import GoogleProviderImport from "next-auth/providers/google";

const GoogleProvider =
  GoogleProviderImport.default || GoogleProviderImport;

export const authOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
  ],

  secret: process.env.NEXTAUTH_SECRET,

  session: {
    strategy: "jwt",
  },

  callbacks: {
    async signIn({ user, account, profile }) {
      const existingUser = await getUserByEmail(user.email);

      if (!existingUser) {
        await createUserIfNotExists({
          email: user.email,
          fullName: user.name,
          profilePhoto: user.image || profile?.picture || null,
          googleId: profile.sub || account.providerAccountId,
        });
        user.isNewUser = true;
      }

      return true;
    },

    async jwt({ token, user }) {
      if (user?.isNewUser) {
        token.isNewUser = true;
      }

      const existingUser = await getUserByEmail(token.email);
      if (existingUser) {
        token._id = existingUser._id;
        token.role = existingUser.role;
        token.username = existingUser.username;
        token.fullName = existingUser.fullName;
        token.profilePhoto = existingUser.profile?.profilePhoto;
        token.profileCompletion = existingUser.profileCompletion ?? 0;
      }

      return token;
    },

    async session({ session, token }) {
      session.user = {
        email: session.user.email,
        _id: token._id,
        username: token.username,
        fullName: token.fullName,
        role: token.role ?? null,
        profilePhoto: token.profilePhoto,
        isNewUser: token.isNewUser ?? false,
        profileCompletion: token.profileCompletion ?? 0,
      };

      return session;
    },
  },
};
