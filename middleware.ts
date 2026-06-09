import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

// i18n-only middleware. Auth has been removed from this front-end shell —
// re-introduce route protection here when the backend is rebuilt.
export default createMiddleware(routing);

export const config = {
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
