import { type NextRequest } from 'next/server'
import { createClient } from '@/lib/supabase/middleware'
import createIntlMiddleware from 'next-intl/middleware';

const intlMiddleware = createIntlMiddleware({
  locales: ['en', 'so'],
  defaultLocale: 'en'
});

export async function middleware(request: NextRequest) {
  const { supabase, response } = createClient(request)

  // Refresh session if expired - required for Server Components
  await supabase.auth.getSession()

  // Run the i18n middleware
  const i18nResponse = intlMiddleware(request);

  // Add the i18n headers to the Supabase response
  i18nResponse.headers.forEach((value, key) => {
    response.headers.set(key, value);
  });

  return response
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - /api/
     */
    '/((?!_next/static|_next/image|favicon.ico|api/).*)',
  ],
}
