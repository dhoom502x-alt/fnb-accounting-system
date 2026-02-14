import { NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import { PrismaAdapter } from '@auth/prisma-adapter';
import { prisma } from './db';
import * as bcrypt from 'bcryptjs';
import { UserRole } from '@prisma/client';

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma) as any,
  providers: [
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error('البريد الإلكتروني وكلمة المرور مطلوبان');
        }

        const user = await prisma.user.findUnique({
          where: { email: credentials.email },
          include: {
            brandAccess: {
              include: { brand: true },
            },
            branchAccess: {
              include: { branch: true },
            },
          },
        });

        if (!user) {
          throw new Error('بيانات الدخول غير صحيحة');
        }

        if (!user.isActive) {
          throw new Error('حسابك معطل. يرجى الاتصال بالإدارة');
        }

        const isPasswordValid = await bcrypt.compare(
          credentials.password,
          user.password
        );

        if (!isPasswordValid) {
          throw new Error('بيانات الدخول غير صحيحة');
        }

        return {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
          brandAccess: user.brandAccess.map((ba) => ({
            id: ba.brandId,
            name: ba.brand.nameAr,
          })),
          branchAccess: user.branchAccess.map((ba) => ({
            id: ba.branchId,
          })),
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
        token.brandAccess = user.brandAccess;
        token.branchAccess = user.branchAccess;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.role = token.role as UserRole;
        session.user.brandAccess = token.brandAccess as any;
        session.user.branchAccess = token.branchAccess as any;
      }
      return session;
    },
  },
  pages: {
    signIn: '/login',
  },
  session: {
    strategy: 'jwt',
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  secret: process.env.NEXTAUTH_SECRET,
};
