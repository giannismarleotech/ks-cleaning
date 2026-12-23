// Beide Cloudflare-links volgen dezelfde release in GitHub.
const pages = 'https://ks-cleaning.pages.dev';

export default {
  async fetch(request) {
    if (!['GET','HEAD'].includes(request.method)) {
      return new Response('Methode niet toegestaan', {
        status: 405, headers: { Allow: 'GET, HEAD' }
      });
    }
    const incoming = new URL(request.url);
    const target = new URL(pages);
    target.pathname = incoming.pathname;
    target.search = incoming.search;
    const headers = new Headers();
    for (const key of ['Accept','Range','If-Range','If-Modified-Since','If-None-Match']) {
      const value = request.headers.get(key);
      if (value) headers.set(key,value);
    }
    try {
      const origin = await fetch(target, {method:request.method,headers,redirect:'manual'});
      const response = new Response(origin.body,origin);
      const location = response.headers.get('Location');
      if (location) {
        const to = new URL(location,target);
        if (to.origin === pages) {
          to.host = incoming.host;
          to.protocol = incoming.protocol;
          response.headers.set('Location',to.href);
        }
      }
      response.headers.set('X-Robots-Tag','noindex, nofollow');
      response.headers.set('X-Content-Type-Options','nosniff');
      response.headers.delete('Set-Cookie');
      return response;
    } catch (error) {
      console.error(JSON.stringify({message:'KS-Cleaning Pages niet bereikbaar',type:error.name}));
      return new Response('Tijdelijk niet bereikbaar. Probeer het later opnieuw.', {
        status:502, headers:{'Retry-After':'60','Cache-Control':'no-store'}
      });
    }
  }
};
