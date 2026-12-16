import { NextRequest, NextResponse } from "next/server";
import { compactVerify } from "jose";
import { ROUTES } from "@/lib/routes";
import { Role, RoleEnum } from "@/lib/schema/userSchema";
import { homePathFor } from "@/lib/api/auth";
import { accessTokenClaimSchema } from "@/lib/schema/tokenSchema";

const SECRET = process.env.JWT_SECRET!;
const ISSUER = process.env.JWT_ISSUER!;
const AUDIENCE = process.env.JWT_AUDIENCE!;
const ACCESS_COOKIE = "accessToken";

if (!SECRET || !ISSUER || !AUDIENCE) {
  throw new Error("JWT_SECRET, JWT_ISSUER or JWT_AUDIENCE is missing");
}

const PUBLIC_ROUTES = [
  ROUTES.home,
  ROUTES.resetPassword,
  ROUTES.google.callback,
  ROUTES.sessionRefresh,
];

const GUEST_ONLY_ROUTES = [
  ROUTES.login,
  ROUTES.register,
  ROUTES.forgotPassword,
];

const LANDLORD_ROUTES = [
  ROUTES.landlord.root,
  ROUTES.properties.root,
  ROUTES.leases.new,
];

const TENANT_ROUTES = [ROUTES.tenant.root, ROUTES.leases.invitation];

const KEY = new TextEncoder().encode(SECRET);

export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  if (isPublicRoute(pathname)) {
    return NextResponse.next();
  }

  const accessToken = request.cookies.get(ACCESS_COOKIE)?.value;
  const session = accessToken ? await verifyAccessToken(accessToken) : null;
  const isGuestOnly = isGuestOnlyRoute(pathname);

  if (!session || session.expired) {
    if (isGuestOnly) return NextResponse.next();

    // token is present but invalid: refreshing isn't the answer
    if (accessToken && !session) return redirectToLogin(request);

    const url = new URL(ROUTES.sessionRefresh, request.url);
    url.searchParams.set("returnTo", pathname + search);
    return NextResponse.redirect(url);
  }

  const { claims } = session;

  // Logged in user are not allowed to visit the guest only routes
  if (isGuestOnly) {
    return redirectToHome(request, claims.role);
  }

  // Authorization
  const requiredRole = requiredRoleForPath(pathname);
  if (requiredRole && requiredRole !== claims.role) {
    return redirectToHome(request, claims.role);
  }

  return NextResponse.next();
}

async function verifyAccessToken(token: string) {
  try {
    const { payload, protectedHeader } = await compactVerify(token, KEY, {
      algorithms: ["HS256"],
    });

    if (protectedHeader.alg !== "HS256") return null;

    const result = accessTokenClaimSchema.safeParse(
      JSON.parse(new TextDecoder().decode(payload)),
    );

    if (!result.success) {
      console.warn("Invalid token claims", result.error.issues);
      return null;
    }

    const claims = result.data;
    const now = Math.floor(Date.now() / 1000);

    if (claims.iss !== ISSUER || ![claims.aud].flat().includes(AUDIENCE)) {
      return null;
    }

    return {
      claims,
      expired: claims.exp <= now + 10,
    };
  } catch (error) {
    console.warn("Token verification failed", error);
    return null;
  }
}

function matchesAnyRoute(pathname: string, routes: string[]) {
  return routes.some((route) => matchesRoute(pathname, route));
}

function matchesRoute(pathname: string, route: string) {
  return pathname === route || pathname.startsWith(`${route}/`);
}

function isGuestOnlyRoute(pathname: string) {
  return GUEST_ONLY_ROUTES.some((route) => matchesRoute(pathname, route));
}

function redirectToHome(request: NextRequest, role: Role) {
  return NextResponse.redirect(new URL(homePathFor(role), request.url));
}

function isPublicRoute(pathname: string) {
  return PUBLIC_ROUTES.some((route) => matchesRoute(pathname, route));
}

function requiredRoleForPath(pathname: string): Role | null {
  const isLeaseEdit = /^\/leases\/[^/]+\/edit$/.test(pathname);

  if (isLeaseEdit || matchesAnyRoute(pathname, LANDLORD_ROUTES)) {
    return RoleEnum.enum.LANDLORD;
  }

  if (matchesAnyRoute(pathname, TENANT_ROUTES)) {
    return RoleEnum.enum.TENANT;
  }

  // Admin routes needs to be handled here.

  return null;
}

function redirectToLogin(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const login = request.nextUrl.clone();
  login.pathname = ROUTES.login;
  login.search = "";
  login.searchParams.set("returnTo", pathname + search);

  return NextResponse.redirect(login);
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
