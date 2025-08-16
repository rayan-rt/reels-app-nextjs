import withAuth from "next-auth/middleware";
import { NextResponse } from "next/server";

withAuth(
  function middleware() {
    return NextResponse.next();
  },
  {
    callbacks: {
      authorized({ token, req }) {
        let { pathname } = req.nextUrl;
        if (
          pathname.startsWith("/api/auth") ||
          pathname.startsWith("/api/videos") ||
          pathname === "/" ||
          pathname === "/signin" ||
          pathname === "/signup"
        ) {
          return true;
        }

        return !!token; // return as a boolean
      },
    },
  }
);

/*
  Match all request paths except:
    - _next/static (static files)
    - _next/image (image optimization files)
    - favicon.ico (favicon file)
    - public folder
*/
const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|public/).*)"],
};

export { withAuth, config };
