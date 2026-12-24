// Centraal beheer van de gepubliceerde pagina's. Statische bestanden en
// de oorspronkelijke pagina's blijven als terugval beschikbaar op Pages.
const dashboard='https://cleaning-beheer.giannismarleotech.workers.dev'
const site='ks'
const routes=new Set(["/","/glazenwasser-gent/","/glazenwasser-laarne/","/gevel-en-dak-reiniging/","/softwash-reiniging/","/mobielecar-en-truckwash/","/interieurcleaning-tapijten/","/algemenereiniging/","/contact/","/book-online/"])
const mainHost='www.ks-cleaning.be'
const mainOrigin='https://'+mainHost

// De editor kan nog de oude robots-tag bevatten. Bepaal de indexering
// aan de hand van de host, ook als iemand de pagina opnieuw opslaat.
function renderedPage(response, page) {
  return new HTMLRewriter()
    .on('head meta[name="robots"]', {element(tag){tag.remove()}})
    .on('head link[rel="canonical"]', {element(tag){tag.remove()}})
    .on('head', {element(head){
      head.append('<link rel="canonical" href="'+mainOrigin+page+'">',{html:true})
    }})
    .transform(response)
}

export default {
  async fetch(request,env){
    const u=new URL(request.url)
    if(!['GET','HEAD'].includes(request.method))return new Response('Methode niet toegelaten.',{status:405,headers:{Allow:'GET, HEAD'}})
    if(u.hostname==='nl.ks-cleaning.be'){
      return Response.redirect(mainOrigin+u.pathname+u.search,301)
    }
    const preview=u.hostname!==mainHost
    if(u.pathname==='/pages-sitemap.xml'){
      u.pathname='/sitemap.xml'
      return env.ASSETS.fetch(new Request(u,request))
    }
    if(/^\/(beheer|dashboard)\/?$/.test(u.pathname))return Response.redirect(dashboard+'/',302)
    const page=u.pathname.replace(/\/index\.html$/,'/').replace(/\.html$/,'').replace(/\/?$/,'/')
    if(!routes.has(page))return env.ASSETS.fetch(request)
    if(page!==u.pathname){
      u.pathname=page
      return Response.redirect(u.href,308)
    }
    try{
      const response=await fetch(dashboard+'/render/'+site+page,{method:request.method,redirect:'manual',signal:AbortSignal.timeout(7000)})
      if(response.ok&&response.headers.get('X-Cleaning-Site')===site){
        const headers=new Headers({
          'Content-Type':'text/html; charset=utf-8',
          'Cache-Control':'no-store',
          'Referrer-Policy':'strict-origin-when-cross-origin',
          'X-Content-Type-Options':'nosniff',
          'Permissions-Policy':'camera=(), microphone=(), geolocation=()',
          'X-Site-Version':response.headers.get('X-Site-Version')||'0',
          'X-Cleaning-Site':site
        })
        if(preview)headers.set('X-Robots-Tag','noindex, nofollow')
        if(request.method==='HEAD')return new Response(null,{headers})
        const live=renderedPage(new Response(response.body,{headers}),page)
        if(page!=='/'||request.method!=='GET'||Date.now()>=Date.parse('2027-01-03T23:00:00Z'))return live
        return new HTMLRewriter().on("body",{element(el){el.append('<script defer src="/feest26.js"></script>',{html:true})}}).transform(live)
      }
    }catch{ /* Gebruik de statische kopie als de beheerdienst niet reageert. */ }
    const original=await env.ASSETS.fetch(request)
    const fallback=new Response(original.body,original)
    if(preview)fallback.headers.set('X-Robots-Tag','noindex, nofollow')
    else if(fallback.ok)fallback.headers.delete('X-Robots-Tag')
    fallback.headers.set('X-Cleaning-Fallback','static')
    fallback.headers.set('Cache-Control','no-store')
    return fallback
  }
}
