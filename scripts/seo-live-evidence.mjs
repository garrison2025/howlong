// Adapt the existing manual production report, not a new HTTP crawler.
export function seoEvidence(report,expectedOrigin,locations,passed){
 const origin=report.origin;
 const listed=new Set(locations);
 const pages=report.pages.map(r=>{
  const p={route:r.route,http_status:r.status,final_url:r.finalUrl,
   sitemap_listed:listed.has(origin+r.route)?true:report.sitemap.correct&&report.sitemap.status===200?false:null};
  if(r.status===200){p.title=r.title;p.description=r.description;p.h1=r.h1?[r.h1]:[];
   p.canonical=r.canonical?[r.canonical]:[];p.robots_meta=[r.robots,r.robotsHeader].filter(Boolean);
   p.schema_count=r.schemaCount;p.schema_sha256=r.schemaHash;p.in_site_links=r.internalLinks.length;}
  return p;
 });
 const complete=pages.length>0&&new Set(pages.map(p=>p.route)).size===pages.length&&pages.every(p=>p.http_status===200&&p.final_url===origin+p.route&&p.canonical?.length===1&&p.canonical[0]===origin+p.route&&p.robots_meta?.length&&!p.robots_meta.some(x=>/\bnoindex\b/i.test(x))&&p.sitemap_listed===true);
 return {kind:'seo-live',production:origin,status:!passed?'FAIL':origin===expectedOrigin&&complete&&report.sitemap.status===200?'PASS':'PARTIAL',pages,observed_at:report.checkedAt,scope:'Existing manual public HTTP audit; exact owned origin and observed routes, deployed revision not established'};
}
