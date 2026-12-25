import { NextResponse } from "next/server";
import { auth } from "@/auth";

// Daftar route yang butuh login & khusus admin (sesuaiin sama route projek lo)
const protectedRoutes = ["/checkout", "/orders", "/profile"];
const adminRoutes = ["/admin"];
const authRoutes = ["/signin"];

export const proxy = auth((req) => {
  const { nextUrl } = req;
  const isLoggedIn = !!req.auth;
  const userRole = req.auth?.user?.role?.toLowerCase();

  const isProtectedRoute = protectedRoutes.some((route) =>
    nextUrl.pathname.startsWith(route),
  );
  const isAdminRoute = adminRoutes.some((route) =>
    nextUrl.pathname.startsWith(route),
  );
  const isAuthRoute = authRoutes.some((route) =>
    nextUrl.pathname.startsWith(route),
  );

  // 1. Kalau udah login tapi buka /signin -> lempar ke home
  if (isAuthRoute && isLoggedIn) {
    return NextResponse.redirect(new URL("/", nextUrl));
  }

  // 2. Kalau belum login tapi buka route protected atau admin -> lempar ke /signin
  if ((isProtectedRoute || isAdminRoute) && !isLoggedIn) {
    const signInUrl = new URL("/signin", nextUrl);
    signInUrl.searchParams.set("callbackUrl", nextUrl.pathname);
    return NextResponse.redirect(signInUrl);
  }

  // 3. Kalau udah login tapi bukan admin, maksa masuk /admin -> lempar ke home
  if (isAdminRoute && userRole !== "admin") {
    return NextResponse.redirect(new URL("/", nextUrl));
  }

  return NextResponse.next();
});

export const config = {
  // Jangan jalanin proxy di file statis, gambar, dan API auth
  matcher: ["/((?!api/auth|_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
