import { auth } from "@/auth"
import { NextResponse } from "next/server"

const PROTECTED_PAGES = ["/forms"]
const PROTECTED_API = ["/api/forms"]
const AUTH_ROUTES = ["/login"]

export default auth((req) => {
  const { pathname } = req.nextUrl
  const session = req.auth

  const isProtectedPage = PROTECTED_PAGES.some((r) => pathname.startsWith(r))
  const isProtectedApi = PROTECTED_API.some((r) => pathname.startsWith(r))
  const isAuthRoute = AUTH_ROUTES.includes(pathname)

  if (isProtectedApi && !session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  if (isProtectedPage && !session) {
    return NextResponse.redirect(new URL("/login", req.url))
  }

  if (isAuthRoute && session) {
    return NextResponse.redirect(new URL("/forms", req.url))
  }
})

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
}
