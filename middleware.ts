import { auth } from "@/auth"
import { NextResponse } from "next/server"

const PROTECTED_ROUTES = ["/forms"]
const AUTH_ROUTES = ["/login"]

export default auth((req) => {
  const { pathname } = req.nextUrl
  const session = req.auth

  const isProtected = PROTECTED_ROUTES.some((r) => pathname.startsWith(r))
  const isAuthRoute = AUTH_ROUTES.includes(pathname)

  if (isProtected && !session) {
    return NextResponse.redirect(new URL("/login", req.url))
  }

  if (isAuthRoute && session) {
    return NextResponse.redirect(new URL("/forms", req.url))
  }
})

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|api).*)"],
}
