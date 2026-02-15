import { NextAuthOptions } from 'next-auth';
import GoogleProvider from 'next-auth/providers/google';
import { PrismaAdapter } from '@auth/prisma-adapter';
import { prisma } from './prisma';
import type { Adapter } from 'next-auth/adapters';

const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'office@elephantdesign.co.il';

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma) as Adapter,
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],
  callbacks: {
    async signIn({ user }) {
      if (!user.email) return false;

      // Check if admin
      if (user.email === ADMIN_EMAIL) {
        await prisma.user.upsert({
          where: { email: user.email },
          update: { role: 'admin' },
          create: {
            email: user.email,
            name: user.name,
            role: 'admin',
          },
        });
        return true;
      }

      // Check if user exists (approved designer)
      const existingUser = await prisma.user.findUnique({
        where: { email: user.email },
      });

      if (existingUser) return true;

      // Not an approved designer - deny access
      return '/unauthorized';
    },
    async session({ session, user }) {
      if (session.user) {
        const dbUser = await prisma.user.findUnique({
          where: { id: user.id },
        });
        (session.user as any).id = user.id;
        (session.user as any).role = dbUser?.role || 'designer';
      }
      return session;
    },
  },
  pages: {
    signIn: '/',
    error: '/auth-error',
  },
};
