import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { z } from "zod";
import dbConnect from "@/lib/dbConnect";
import User from "@/models/User";

const credentialsSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(1),
});

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Credentials({
      async authorize(credentials) {
        await dbConnect();
        const validation = credentialsSchema.safeParse(credentials);
        if (!validation.success) return null;

        const user = await User.findOne({ email: validation.data.email.toLowerCase() });
        if (!user) return null;

        const isPasswordCorrect = await bcrypt.compare(validation.data.password, user.password);
        if (!isPasswordCorrect) return null;

        return { id: user._id.toString(), name: user.name, email: user.email };
      },
    }),
  ],
  pages: { signIn: "/login" },
  callbacks: {
    async jwt({ token, user }) {
      if (user) token.id = user.id;
      return token;
    },
    async session({ session, token }) {
      if (token?.id) session.user.id = token.id;
      return session;
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
});
