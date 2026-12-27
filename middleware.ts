import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { readSession } from './lib/session';

/* pages open to everyone; the rest need a session */

const PUBLIC_PATHS = new Set(['/', '/join']);

export async function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;

    const role = await readSession(
        request.cookies.get('shrwd_beta_access')?.value,
        process.env.SESSION_SECRET,
    );
    const hasAccess = role !== null;

    if (!hasAccess && !PUBLIC_PATHS.has(pathname)) {
        return NextResponse.redirect(new URL('/', request.url));
    }

    if (hasAccess && pathname === '/') {
        return NextResponse.redirect(new URL('/dashboard', request.url));
    }

    /* clear an invalid cookie */
    const response = NextResponse.next();
    if (!hasAccess && request.cookies.has('shrwd_beta_access')) {
        response.cookies.set('shrwd_beta_access', '', { maxAge: 0, path: '/' });
    }
    return response;
}

export const config = {
    /* api routes check access themselves */
    matcher: ['/((?!api|_next/static|_next/image|.*\\..*).*)'],
};
