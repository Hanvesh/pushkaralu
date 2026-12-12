import NextAuth from 'next-auth';
import Keycloak from 'next-auth/providers/keycloak';

/** The portal delegates credential verification and MFA to RMC Keycloak. */
export const { handlers, auth, signIn, signOut } = NextAuth({
  trustHost: true,
  providers: [Keycloak],
  callbacks: {
    async jwt({ token, profile }) {
      if (profile && typeof profile === 'object') {
        const realmAccess = (profile as { realm_access?: { roles?: string[] } }).realm_access;
        token.roles = realmAccess?.roles ?? [];
      }
      return token;
    },
    async session({ session, token }) {
      session.user.roles = (token.roles as string[] | undefined) ?? [];
      return session;
    }
  },
  pages: { signIn: '/sign-in' }
});
