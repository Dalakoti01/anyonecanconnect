'use client';

import { useSelector } from 'react-redux';
import { SessionProvider } from "next-auth/react";
import GuestFooter from './GuestFooter';
import FreelancersFooter from '../freelancer/FreelancerFooter';
import ClientFooter from '../client/ClientFooter';
import { usePathname } from 'next/navigation';
import ClientNavbar from '../client/ClientNavbar';
import FreelancerNavbar from '../freelancer/FreelancerNavbar';
import SessionRedirectWrapper from '../SessionsRedirectWrapper';

export default function AppLayout({ children, isAuthenticated }) {
  const { user } = useSelector((state) => state.auth);
  const pathname = usePathname();

  const noFooterRoutes = ['/login', '/signup', '/forget-password'];
  const hideFooter = noFooterRoutes.includes(pathname);

  return (
    <SessionProvider>
      <SessionRedirectWrapper>
        <>
          {/* ✅ NAVBAR — TOKEN decides IF, REDUX decides WHICH */}
          {isAuthenticated && user?.role === "freelancer" && (
            <FreelancerNavbar />
          )}

          {isAuthenticated && user?.role === "client" && (
            <ClientNavbar />
          )}

          <main>{children}</main>

          {/* ✅ FOOTER */}
          {!hideFooter && (
            !isAuthenticated
              ? <GuestFooter />
              : user?.role === 'freelancer'
                ? <FreelancersFooter />
                : <ClientFooter />
          )}
        </>
      </SessionRedirectWrapper>
    </SessionProvider>
  );
}
