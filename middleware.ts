export { auth as middleware } from "@/lib/auth";

export const config = {
  matcher: ["/dashboard/:path*", "/test/:path*", "/result/:path*", "/ai/:path*", "/admin/:path*"]
};
