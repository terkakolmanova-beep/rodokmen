// Přihlašovací brána pro Vercel (Routing Middleware). Vyrábí tools/export_web.py – ručně neupravovat.
// Odpověď tu není, jen její otisk (SHA-256), který přihlašovací stránka uloží do cookie „rodokmen“.
const HASH = '7d790abafc1839e9acba642bb9f0016f1865f83f4661b1d745d54dd9c0a8fc4c';

export const config = { matcher: ['/((?!prihlaseni\.html$|_vercel/).*)'] };

export default async function middleware(request) {
  const m = (request.headers.get('cookie') || '').match(/(?:^|;\s*)rodokmen=([0-9a-f]+)/);
  if (m && m[1] === HASH) return;   // přihlášený: pokračovat na stránku
  const login = await fetch(new URL('/prihlaseni.html', request.url));
  return new Response(await login.text(), {
    status: 401,
    headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex, nofollow' },
  });
}
