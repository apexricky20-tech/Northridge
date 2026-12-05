import fs from "fs"; import C from "./src/content.js";
const wa = m => `https://wa.me/${C.phone}?text=${encodeURIComponent(m)}`;
const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(C.mapsQuery)}`;
const nav = [["/","Home"],["/rooms/","Rooms"],["/choma-zone/","Choma Zone"],["/bar-restaurant/","Bar & Restaurant"],["/experience/","Experience"],["/contact/","Book"]];
const ph = (k,cls="") => `<figure class="ph ${cls}" data-k="${k}"><img src="/images/${k}.webp" alt="${k.replace(/-/g," ")} at ${C.name}" width="800" height="600" loading="lazy" onerror="this.remove()"><figcaption>${k}</figcaption></figure>`;
const btn = (t,m,c="") => `<a class="btn mag ${c}" href="${wa(m)}" target="_blank" rel="noopener">${t}</a>`;
const trust = `<ul class="trust"><li>★ Rated ${C.rating} on Google</li><li>Direct booking, no commission</li><li>Check-in ${C.checkIn} · Check-out ${C.checkOut}</li><li>Free parking & WiFi</li></ul>`;
const ld = {"@context":"https://schema.org","@type":"LodgingBusiness",name:C.name,telephone:"+"+C.phone,checkinTime:C.checkIn,checkoutTime:C.checkOut,address:{"@type":"PostalAddress",streetAddress:"Choma Zone, Sabasaba, Kimana–Loitoktok Road",addressLocality:"Kimana",addressRegion:"Kajiado County",addressCountry:"KE"}};
const crumb=(p,t)=>{const l=(nav.find(n=>n[0]===p)||[0,t])[1];return `<nav class="bc" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><span aria-current="page">${l}</span></nav><script type="application/ld+json">${JSON.stringify({"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:"Home",item:C.SITE_URL+"/"},{"@type":"ListItem",position:2,name:l,item:C.SITE_URL+p}]})}</script>`};
const page = (p,title,desc,msg,body) => `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${title}</title><meta name="description" content="${desc}"><link rel="canonical" href="${C.SITE_URL}${p}">
<meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:type" content="website"><meta property="og:image" content="${C.SITE_URL}/images/og.webp">
<meta name="theme-color" content="#14110f"><link rel="preload" as="image" href="/images/hero.webp" fetchpriority="high">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,800&family=Inter:wght@400;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/style.css"><script type="application/ld+json">${JSON.stringify(ld)}</script></head>
<body><div class="veil"></div><canvas id="embers" aria-hidden="true"></canvas><div class="grain"></div>
<header><a class="logo" href="/">Northridge<span>Kimana</span></a><button class="mt" aria-label="Menu" aria-expanded="false">Menu</button><nav>${nav.map(([h,t])=>`<a href="${h}"${h===p?' aria-current="page"':""}>${t}</a>`).join("")}</nav></header>
${p==="/"?"":crumb(p,title)}<main>${body}</main>
<footer><p>${C.name}<br>${C.address}</p><p><a href="tel:+${C.phone}">${C.phoneShow}</a> · <a href="${maps}">Directions</a></p></footer>
<div class="sticky">${btn("Book on WhatsApp",msg,"sm")}<a class="btn ghost sm" href="tel:+${C.phone}">Call</a></div>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script><script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"></script><script src="https://cdn.jsdelivr.net/npm/lenis@1.1.13/dist/lenis.min.js"></script><script src="/main.js" defer></script></body></html>`;
const out = (p,h) => { const d = "dist"+p; fs.mkdirSync(d,{recursive:true}); fs.writeFileSync(d+"index.html",h); };
const pages = {
"/": ["Guest House in Kimana | Northridge, Your Base for Amboseli","Stay at Northridge Guest House Kimana: mountain views, free parking & WiFi, bar and nyama choma. Book direct on WhatsApp.","Hi Northridge, I'd like to book a stay (from your home page).",
`<section class="hero"><div class="hl" data-p="-30">${ph("hero","bg")}</div><p class="eyebrow" data-r>${C.hero.eyebrow}</p><h1>${C.hero.h.map(l=>`<span class="sp">${l}</span>`).join("")}</h1><p class="sub" data-r>${C.hero.sub}</p><div data-r>${btn("Book on WhatsApp","Hi Northridge, I'd like to check availability (from your home page).")}<span class="badge">★ Rated ${C.rating} on Google</span></div></section>
<section class="tease">${[["Stay","/rooms/","Rooms with mountain views, a garden and free parking.","exterior"],["Choma Zone","/choma-zone/","Open-coal grilling, ember-lit evenings.","choma-grill"],["Bar & Restaurant","/bar-restaurant/","Unwind on-site after the road.","bar"]].map(([t,h,d,k],i)=>`<a class="card r${i}" href="${h}" data-r>${ph(k)}<h2>${t}</h2><p>${d}</p></a>`).join("")}</section>
<section class="strip" data-r><h2>Why guests book direct</h2>${trust}<p>Best rate when you book direct.</p></section>
<section class="loc" data-r><h2>Find us in Kimana</h2><p>${C.address}</p><a class="btn ghost" href="${maps}">Get directions</a></section>
<section class="final" data-r><h2>Your table by the fire is waiting.</h2>${btn("Book on WhatsApp","Hi Northridge, I'd like to book a room or a table.")}</section>`],
"/rooms/": ["Rooms & Accommodation in Kimana | Northridge","Guest rooms in Kimana near Amboseli. Free parking and WiFi. Ask for rates and availability on WhatsApp.","Hi Northridge, I'd like to check room availability.",
`<section class="pg"><h1>Rest well. Wake to Kilimanjaro.</h1><p class="sub">Rates: ask on WhatsApp. ${C.verified.join(" · ")}.</p><div class="grid">${C.rooms.map(r=>`<article class="card" data-r>${ph(r.id)}<h2>${r.name}</h2><p>${r.blurb}</p><p class="tags">${r.tags.map(t=>`<span>${t}</span>`).join("")}</p>${btn("Check availability on WhatsApp",`Hi Northridge, I'd like to check availability for: ${r.name}.`,"sm")}</article>`).join("")}</div></section>`],
"/choma-zone/": ["Nyama Choma in Kimana | Choma Zone, Northridge","Grilled nyama choma at Choma Zone, Kimana. Order or reserve a table on WhatsApp.","Hi Northridge, I'd like to order or reserve a table at Choma Zone.",
`<section class="pg smoke"><h1>Fire. Smoke. Choma.</h1><p class="sub">Slow coals, long evenings, Kilimanjaro behind you.</p>${ph("choma-grill","wide")}<h2>The menu</h2><p class="note">Placeholder items: owner to confirm.</p><ul class="menu">${C.menu.map(m=>`<li data-r><b>${m.n}</b><span>${m.d}</span><em>Ask on WhatsApp</em></li>`).join("")}</ul>${btn("Order or reserve a table","Hi Northridge, I'd like to order or reserve a table at Choma Zone.")}</section>`],
"/bar-restaurant/": ["Bar & Restaurant in Kimana | Northridge","On-site bar at Northridge Guest House, Kimana. Garden, terrace and mountain views.","Hi Northridge, I'd like to know about the bar and restaurant.",
`<section class="pg"><h1>Cold drinks. Warm dusk.</h1>${ph("bar","wide")}<p class="sub">An on-site bar, a garden and a terrace to end the day.</p><p>${C.hours}</p>${btn("Ask about the bar on WhatsApp","Hi Northridge, I'd like to know about the bar and restaurant.")}</section>`],
"/experience/": ["Amboseli Base & Kimana Guide | Northridge Gallery","Photos of Northridge and a guide to Kimana as your base for Amboseli National Park.","Hi Northridge, I'm planning an Amboseli trip and need a base.",
`<section class="pg"><h1>Your base for Amboseli.</h1><div class="hs"><div class="track">${C.gallery.map(k=>ph(k)).join("")}</div></div><div class="arr"><button data-d="-1" aria-label="Previous photos">←</button><button data-d="1" aria-label="Next photos">→</button></div><div class="mason">${C.gallery.slice().reverse().map(k=>ph(k,"lb")).join("")}</div><ul class="area">${C.area.map(a=>`<li>${a}</li>`).join("")}</ul>${btn("Plan your stay on WhatsApp","Hi Northridge, I'm planning an Amboseli trip and need a base.")}</section><div class="lbox" hidden></div>`],
"/contact/": ["Book & Contact | Northridge Guest House Kimana","Book direct on WhatsApp, call, or get directions to Northridge Guest House, Kimana.","Hi Northridge, I'd like to book.",
`<section class="pg"><h1>Book direct. Instant reply.</h1>${btn("Book on WhatsApp","Hi Northridge, I'd like to book.","big")}<p><a class="btn ghost" href="tel:+${C.phone}">Call ${C.phoneShow}</a> <a class="btn ghost" href="${maps}">Directions</a></p>${trust}
<form id="enq"><label>Name<input name="n" required></label><label>Dates<input name="d" placeholder="e.g. 12–14 Jan"></label><label>Guests<input name="g" type="number" min="1"></label><label>Room<select name="r">${C.rooms.map(r=>`<option>${r.name}</option>`).join("")}<option>Not sure</option></select></label><button class="btn" type="submit">Send via WhatsApp</button></form>
<iframe title="Map" loading="lazy" src="https://www.google.com/maps?q=${encodeURIComponent(C.mapsQuery)}&output=embed" width="600" height="320"></iframe></section>`]
};
fs.rmSync("dist",{recursive:true,force:true});
for (const [p,[t,d,m,b]] of Object.entries(pages)) out(p,page(p,t,d,m,b));
fs.cpSync("public","dist",{recursive:true}); fs.copyFileSync("src/style.css","dist/style.css"); fs.copyFileSync("src/main.js","dist/main.js");
fs.writeFileSync("dist/robots.txt",`User-agent: *\nAllow: /\nSitemap: ${C.SITE_URL}/sitemap.xml\n`);
fs.writeFileSync("dist/sitemap.xml",`<?xml version="1.0"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${Object.keys(pages).map(p=>`<url><loc>${C.SITE_URL}${p}</loc></url>`).join("")}</urlset>`);
fs.writeFileSync("dist/_redirects","");
console.log("built",Object.keys(pages).length,"pages");
