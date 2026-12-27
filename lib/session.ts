/* signed session cookies */

const enc = new TextEncoder();

export type Role = 'granted' | 'guest';

function base64url(buffer: ArrayBuffer): string {
    let binary = '';
    for (const byte of new Uint8Array(buffer)) binary += String.fromCharCode(byte);
    return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

async function hmacKey(secret: string): Promise<CryptoKey> {
    return crypto.subtle.importKey(
        'raw',
        enc.encode(secret),
        { name: 'HMAC', hash: 'SHA-256' },
        false,
        ['sign'],
    );
}

/* constant-time comparison */
export function safeEqual(a: string, b: string): boolean {
    if (a.length !== b.length) return false;
    let diff = 0;
    for (let i = 0; i < a.length; i += 1) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
    return diff === 0;
}

export async function signSession(role: Role, secret: string): Promise<string> {
    const key = await hmacKey(secret);
    const signature = await crypto.subtle.sign('HMAC', key, enc.encode(role));
    return `${role}.${base64url(signature)}`;
}

/* returns the role, or null if the session is not valid */
export async function readSession(
    token: string | undefined,
    secret: string | undefined,
): Promise<Role | null> {
    if (!token || !secret) return null;

    const dot = token.indexOf('.');
    if (dot < 1) return null;

    const role = token.slice(0, dot);
    if (role !== 'granted' && role !== 'guest') return null;

    const expected = await signSession(role, secret);
    return safeEqual(token, expected) ? role : null;
}
