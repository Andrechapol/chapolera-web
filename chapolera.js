/* ChapoleraTours Website-Bausteine 1.0.3 */
(function () {
  'use strict';
  if (window.CT && window.CT.loaded) return;

  var CFG = Object.assign({
    sheet: 'https://docs.google.com/spreadsheets/d/1qEgXjrz6N2N4UvrQeL0_7HSfQbQ71wkuNupNi2pV8uY/export?format=csv',
    gids: { produkte: 0, preise: 1, kurs: 2, tage: 3, stationen: 4, unterkuenfte: 5, zitate: 6, partner: 7, texte: 8, regionen: 9, karte: 10, orte: 11, ablauf: 12 },
    cacheMin: 10,
    stickyTop: 96
  }, window.CT_CONFIG || {});

  var CSS = [
    ':root{--ct-oliv:#8A8B12;--ct-oliv-d:#6f700e;--ct-oliv-h:#e3e5de;--ct-terra:#C05331;--ct-terra-d:#a4432a;--ct-text:#3A3A33;--ct-grau:#6b6b60;--ct-linie:#E4E4DA;--ct-flaeche:#FAFAF7;--ct-weiss:#fff;--ct-radius:10px}',
    '.ct,.ct *{box-sizing:border-box}',
    '.ct{font-family:Inter,system-ui,-apple-system,"Segoe UI",sans-serif;color:var(--ct-text);font-size:18px;line-height:1.65}',
    '.ct p{margin:0 0 12px}.ct p:last-child{margin-bottom:0}',
    '.ct a{color:var(--ct-oliv-d)}',
    '.ct h1,.ct h2,.ct h3{color:var(--ct-text);margin:0;text-wrap:balance}',
    '.ct h1,.ct h2{font-family:"Londrina Solid",Inter,system-ui,sans-serif;font-weight:400;line-height:1.12;letter-spacing:.01em}',
    '.ct h3{font-family:Inter,system-ui,sans-serif;font-weight:600;line-height:1.2;letter-spacing:-.01em}',
    '.ct h1{font-size:54px}.ct h2{font-size:34px}.ct h3{font-size:20px}',
    '@media(max-width:767px){.ct{font-size:17px}.ct h1{font-size:40px}.ct h2{font-size:28px}.ct h3{font-size:19px}}',
    '.ct-abschnitt{margin-top:64px}.ct-abschnitt>h2{margin-bottom:24px}',
    '@media(max-width:767px){.ct-abschnitt{margin-top:48px}}',
    '.ct-label{display:block;font-size:12px;letter-spacing:.09em;text-transform:uppercase;font-weight:600;color:var(--ct-oliv)}',
    '.ct-klein{font-size:14px;color:var(--ct-grau)}',
    '.ct-ico{width:20px;height:20px;flex:none;stroke:currentColor;fill:none;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}',
    '.ct-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:46px;padding:11px 22px;border-radius:8px;font-weight:600;font-size:16px;text-decoration:none!important;border:1.5px solid transparent;cursor:pointer;transition:background .2s,border-color .2s;font-family:inherit}',
    '.ct-btn-p{background:var(--ct-terra);color:#fff!important}.ct-btn-p:hover{background:var(--ct-terra-d)}',
    '.ct-btn-s{border-color:var(--ct-oliv);color:var(--ct-oliv-d)!important;background:transparent}.ct-btn-s:hover{background:var(--ct-oliv-h)}',
    '.ct-link{color:var(--ct-terra)!important;font-weight:600;text-decoration:none!important}.ct-link:hover{text-decoration:underline!important}',
    '.ct :focus-visible{outline:3px solid var(--ct-terra);outline-offset:2px}',
    '.ct-bc{font-size:14px;color:var(--ct-grau);margin:20px 0 16px}.ct-bc a{color:var(--ct-grau);text-decoration:none}.ct-bc a:hover{color:var(--ct-oliv-d);text-decoration:underline}',
    '.ct-bc ol,.ct-bc ul{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:4px 8px}.ct-bc li{margin:0!important;padding:0;background:none}',
    '.ct-raster{display:grid;grid-template-columns:1.6fr 1fr;grid-template-rows:1fr 1fr;gap:16px;aspect-ratio:2.2/1}',
    '.ct-raster img{width:100%;height:100%;object-fit:cover;border-radius:var(--ct-radius);display:block;cursor:zoom-in}',
    '.ct-raster>:first-child{grid-row:1/3}',
    '.ct-raster-dots{display:none}',
    '.ct-raster4{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}.ct-raster4 img{width:100%;aspect-ratio:3/2;height:auto;object-fit:cover;display:block;border-radius:var(--ct-radius);cursor:zoom-in}@media(max-width:767px){.ct-raster4{gap:8px}}@media(min-width:768px){.ct-raster4{aspect-ratio:1/.585;grid-template-rows:minmax(0,1fr) minmax(0,1fr)}.ct-raster4 img{aspect-ratio:auto;height:100%;min-height:0}}',
    '@media(max-width:767px){.ct-raster{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;aspect-ratio:auto;gap:8px;scrollbar-width:none}.ct-raster::-webkit-scrollbar{display:none}.ct-raster>*{flex:0 0 100%;scroll-snap-align:start;aspect-ratio:4/3}.ct-raster-dots{display:flex;justify-content:center;gap:6px;margin-top:10px}.ct-raster-dots i{width:7px;height:7px;border-radius:50%;background:#cfcfc2}.ct-raster-dots i.on{background:var(--ct-oliv)}}',
    '.ct-titel{margin-top:8px}.ct-titel .ct-label{margin-bottom:8px}.ct-titel .ct-unter{font-size:20px;color:var(--ct-grau);margin-top:8px}',
    '.ct-eckdaten{display:flex;flex-wrap:wrap;gap:8px 10px;margin-top:20px}',
    '.ct-chip{display:inline-flex;align-items:center;gap:7px;background:var(--ct-oliv-h);color:var(--ct-oliv-d);border-radius:99px;padding:6px 14px;font-size:15px;font-weight:500}',
    '.ct-chip.preis{background:var(--ct-terra);color:#fff}',
    '.ct-zwei{display:grid;grid-template-columns:minmax(0,1fr) 330px;gap:48px;align-items:start;margin-top:40px}',
    '@media(max-width:959px){.ct-zwei{grid-template-columns:minmax(0,1fr);gap:32px}}',
    '.ct-highlights{list-style:none;padding:0;margin:20px 0 0;display:grid;gap:10px}',
    '.ct-highlights li{display:grid;grid-template-columns:22px 1fr;gap:10px;margin:0;padding:0;background:none}',
    '.ct-highlights li:before{content:"";width:20px;height:20px;margin-top:3px;border-radius:50%;background:var(--ct-oliv-h) url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27%238A8B12%27 stroke-width=%273%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27%3E%3Cpath d=%27M5 12l5 5L20 7%27/%3E%3C/svg%3E") center/12px no-repeat}',
    '.ct-preisbox{position:sticky;background:var(--ct-weiss);border:1px solid var(--ct-linie);border-radius:14px;padding:24px;box-shadow:0 6px 24px rgba(58,58,51,.07)}',
    '.ct-preisbox .ct-ab{font-size:14px;color:var(--ct-grau)}.ct-preisbox .ct-gross{font-size:30px;font-weight:600;color:var(--ct-terra);line-height:1.1;font-variant-numeric:tabular-nums}',
    '.ct-staffel{list-style:none;margin:16px 0;padding:0;border-top:1px solid var(--ct-linie)}',
    '.ct-staffel li{display:flex;justify-content:space-between;gap:12px;padding:10px 0;border-bottom:1px solid var(--ct-linie);margin:0;background:none;font-size:15px}',
    '.ct-staffel b{font-weight:600;white-space:nowrap;font-variant-numeric:tabular-nums}',
    '.ct-preisbox .ct-btn{width:100%;margin-top:4px}',
    '.ct-person{display:flex;align-items:center;gap:12px;margin-top:16px;font-size:14px;line-height:1.4;color:var(--ct-grau)}',
    '.ct-person img,.ct-person .ct-avatar{width:48px;height:48px;border-radius:50%;object-fit:cover;flex:none;background:var(--ct-oliv-h);display:grid;place-items:center;color:var(--ct-oliv);font-weight:600}',
    '.ct-person b{color:var(--ct-text);display:block}',
    '.ct-fuss{font-size:14px;color:var(--ct-grau);margin-top:14px;line-height:1.5}',
    '.ct-kacheln{display:grid;grid-template-columns:repeat(var(--n,3),minmax(0,1fr));gap:12px}',
    '@media(max-width:959px){.ct-kacheln{grid-template-columns:repeat(2,minmax(0,1fr))}}',
    '.ct-kachel{background:var(--ct-oliv-h);border-radius:var(--ct-radius);padding:16px 18px;display:grid;grid-template-columns:24px 1fr;gap:4px 12px;align-items:start}',
    '.ct-kachel .ct-ico{color:var(--ct-oliv);width:22px;height:22px;margin-top:2px;grid-row:1/3}',
    '.ct-kachel small{font-size:13px;color:var(--ct-grau);display:block;line-height:1.3}',
    '.ct-kachel strong{font-size:16px;font-weight:600;line-height:1.35}',
    '.ct-kachel.hell{background:var(--ct-weiss);border:1px solid var(--ct-linie)}',
    '.ct-kachel p{grid-column:2;font-size:15px;color:var(--ct-grau);margin:0;line-height:1.45}',
    '.ct-galerie{columns:4 220px;column-gap:12px}',
    '.ct-galerie figure{margin:0 0 12px;break-inside:avoid;cursor:zoom-in}',
    '.ct-galerie img{width:100%;display:block;border-radius:var(--ct-radius)}',
    '@media(max-width:767px){.ct-galerie{columns:2;column-gap:8px}.ct-galerie figure{margin-bottom:8px}}',
    '.ct-karte{display:block;width:100%;border-radius:var(--ct-radius);cursor:zoom-in;background:var(--ct-weiss)}',
    'picture:has(>.ct-karte){display:block;padding-bottom:27px}',   
    '.ct-karte-hinweis{font-size:13px;color:var(--ct-grau);margin:6px 0 0;text-align:right}',
    '.ct-rv-leiste{display:flex;justify-content:space-between;align-items:center;gap:12px;margin:28px 0 12px}',
    '.ct-etappen{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none}.ct-etappen::-webkit-scrollbar{display:none}',
    '.ct-etappen button{font:inherit;font-size:14px;border:1px solid var(--ct-linie);background:var(--ct-weiss);color:var(--ct-text);border-radius:99px;padding:6px 14px;cursor:pointer;white-space:nowrap}',
    '.ct-etappen button.on{background:var(--ct-oliv);border-color:var(--ct-oliv);color:#fff}',
    '.ct-pfeile{display:flex;gap:6px;flex:none}',
    '.ct-pfeil{width:42px;height:42px;border-radius:50%;border:1px solid var(--ct-linie);background:var(--ct-weiss);color:var(--ct-oliv-d);display:grid;place-items:center;cursor:pointer;padding:0}',
    '.ct-pfeil:disabled{opacity:.35;cursor:default}',
    '.ct-spur{display:flex;gap:16px;overflow-x:auto;scroll-snap-type:x mandatory;scroll-behavior:smooth;scrollbar-width:none;padding:2px 2px 8px}.ct-spur::-webkit-scrollbar{display:none}',
    '.ct-tag{flex:0 0 calc((100% - 32px)/3);scroll-snap-align:start;background:var(--ct-weiss);border:1px solid var(--ct-linie);border-radius:14px;padding:22px;display:flex;flex-direction:column;gap:8px}',
    '@media(max-width:959px){.ct-tag{flex-basis:calc((100% - 16px)/2)}}',
    '@media(max-width:600px){.ct-tag{flex-basis:86%}}',
    '.ct-tag .ct-label{color:var(--ct-terra)}',
    '.ct-tag h3{font-size:18px}',
    '.ct-tag .ct-sub{font-size:13.5px;color:var(--ct-grau);line-height:1.4}',
    '.ct-tag .ct-txt{font-size:15.5px;line-height:1.6;flex:1}',
    '.ct-thumbs{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:6px}',
    '.ct-thumbs button{padding:0;border:0;background:none;cursor:zoom-in;position:relative;aspect-ratio:1;border-radius:7px;overflow:hidden}',
    '.ct-thumbs img{width:100%;height:100%;object-fit:cover;display:block}',
    '.ct-thumbs .mehr{position:absolute;inset:0;background:rgba(58,58,51,.55);color:#fff;font-weight:600;font-size:17px;display:grid;place-items:center}',
    '.ct-mahl{font-size:13px;color:var(--ct-grau);border-top:1px solid var(--ct-linie);padding-top:8px;margin-top:4px}',
    '.ct-uk-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:16px}',
    '.ct-uk{background:var(--ct-weiss);border:1px solid var(--ct-linie);border-radius:14px;overflow:hidden;display:flex;flex-direction:column}',
    '.ct-uk img{width:100%;aspect-ratio:16/9;object-fit:cover;display:block}',
    '.ct-uk-body{padding:18px 20px;display:flex;flex-direction:column;gap:6px;flex:1}',
    '.ct-uk h3{font-size:18px}.ct-uk h3 span{color:var(--ct-oliv);font-weight:500;margin-left:6px;font-size:15px}',
    '.ct-uk .ct-alt{font-size:14px;color:var(--ct-grau);border-top:1px solid var(--ct-linie);padding-top:10px;margin-top:auto}',
    '.ct-zitate{text-align:center;max-width:760px;margin-left:auto;margin-right:auto}',
    '.ct-zitat{font-family:Georgia,"Times New Roman",serif;font-style:italic;font-size:21px;line-height:1.55;color:var(--ct-text);margin:0}',
    '.ct-zitat-wer{font-size:14px;color:var(--ct-grau);margin-top:12px}',
    '.ct-zitat-nav{display:flex;justify-content:center;align-items:center;gap:14px;margin-top:18px}',
    '.ct-dots{display:flex;gap:7px}.ct-dots i{width:8px;height:8px;border-radius:50%;background:#cfcfc2}.ct-dots i.on{background:var(--ct-oliv)}',
    '.ct-karten{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}',
    '@media(max-width:959px){.ct-karten{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:600px){.ct-karten{grid-template-columns:minmax(0,1fr)}}',
    '.ct-pk{background:var(--ct-weiss);border:1px solid var(--ct-linie);border-radius:14px;overflow:hidden;display:flex;flex-direction:column;text-decoration:none!important;color:inherit!important;transition:box-shadow .2s,transform .2s}',
    '.ct-pk:hover{box-shadow:0 8px 26px rgba(58,58,51,.1)}',
    '.ct-pk img{width:100%;aspect-ratio:1/1;object-fit:cover;display:block}',
    '.ct-pk-body{padding:18px 20px 20px;display:flex;flex-direction:column;gap:6px;flex:1}',
    '.ct-pk h3{font-size:19px}',
    '.ct-pk .ct-meta{font-size:14px;color:var(--ct-grau)}.ct-pk .ct-meta b{color:var(--ct-terra);font-weight:600}',
    '.ct-pk p{font-size:15px;line-height:1.55;margin:4px 0 0;flex:1}',
    '.ct-pk .ct-link{margin-top:10px}',
    '.ct-regionen{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}@media(max-width:767px){.ct-regionen{grid-template-columns:minmax(0,1fr)}}',
    '.ct-region{position:relative;border-radius:14px;overflow:hidden;min-height:300px;display:flex;align-items:flex-end;text-decoration:none!important;color:#fff!important}',
    '@media(max-width:767px){.ct-region{min-height:190px}}',
    '.ct-region img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform .6s}',
    '.ct-region:hover img{transform:scale(1.03)}',
    '.ct-region:after{content:"";position:absolute;inset:0;background:linear-gradient(to top,rgba(30,30,24,.78),rgba(30,30,24,.05) 60%)}',
    '.ct-region div{position:relative;z-index:1;padding:22px}',
    '.ct-region h3{color:#fff;font-size:22px}.ct-region p{font-size:15px;margin:4px 0 8px;opacity:.92}.ct-region small{font-size:14px;font-weight:600}',
    '.ct-abschluss{display:grid;grid-template-columns:96px 1fr auto;gap:24px;align-items:center;background:var(--ct-oliv-h);border-radius:16px;padding:28px 32px}',
    '.ct-abschluss .ct-avatar,.ct-abschluss img{width:96px;height:96px;border-radius:50%;object-fit:cover;background:#e3e3cc;display:grid;place-items:center;color:var(--ct-oliv);font-size:28px;font-weight:600}',
    '.ct-abschluss h2{font-size:24px;margin-bottom:6px}',
    '@media(max-width:767px){.ct-abschluss{grid-template-columns:1fr;text-align:left;padding:24px}.ct-abschluss .ct-avatar,.ct-abschluss img{width:72px;height:72px}}',
    '.ct-akk{border-top:1px solid var(--ct-linie)}',
    '.ct-akk details{border-bottom:1px solid var(--ct-linie)}',
    '.ct-akk summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:16px;padding:18px 0;font-size:18px;font-weight:500}',
    '.ct-akk summary::-webkit-details-marker{display:none}',
    '.ct-akk summary:after{content:"";width:14px;height:14px;flex:none;background:linear-gradient(var(--ct-oliv),var(--ct-oliv)) center/14px 2px no-repeat,linear-gradient(var(--ct-oliv),var(--ct-oliv)) center/2px 14px no-repeat;transition:transform .2s}',
    '.ct-akk details[open] summary:after{transform:rotate(45deg)}',
    '.ct-akk .ct-akk-inhalt{padding:0 0 22px;font-size:17px}',
    '.ct-akk .ct-akk-inhalt [class*=size-]{font-size:inherit!important}',
    '.ct-akk ul{margin:0 0 12px;padding-left:20px}.ct-akk li{margin:4px 0}',
    '.ct-leiste{position:fixed;left:0;right:0;bottom:0;z-index:900;background:var(--ct-weiss);border-top:1px solid var(--ct-linie);box-shadow:0 -6px 20px rgba(58,58,51,.08);padding:10px max(16px,env(safe-area-inset-right)) calc(10px + env(safe-area-inset-bottom)) max(16px,env(safe-area-inset-left));display:flex;align-items:center;justify-content:space-between;gap:16px;transform:translateY(110%);visibility:hidden;transition:transform .3s,visibility 0s .3s}',
    '.ct-leiste.zeigen{transform:none;visibility:visible;transition:transform .3s}',
    '.ct-leiste .ct-l-txt{font-size:14px;line-height:1.3;color:var(--ct-grau)}.ct-leiste .ct-l-txt b{display:block;color:var(--ct-text);font-size:16px}',
    '@media(min-width:768px){.ct-leiste{left:auto;right:24px;bottom:24px;border:1px solid var(--ct-linie);border-radius:14px;padding:12px 14px 12px 20px;min-width:380px}}',
    '.ct-lb{position:fixed;inset:0;z-index:10000;background:rgba(20,20,16,.92);display:none;align-items:center;justify-content:center;flex-direction:column;padding:56px 16px 24px}',
    '.ct-lb.offen{display:flex}',
    '.ct-lb img{max-width:min(1200px,100%);max-height:calc(100vh - 140px);object-fit:contain;border-radius:6px;background:#fff}',
    '.ct-lb figcaption{color:#eee;font-family:Inter,sans-serif;font-size:15px;margin-top:12px;text-align:center;max-width:800px}',
    '.ct-lb button{position:absolute;background:rgba(255,255,255,.12);border:0;color:#fff;width:48px;height:48px;border-radius:50%;cursor:pointer;display:grid;place-items:center}',
    '.ct-lb .zu{top:12px;right:12px}.ct-lb .vor{right:12px;top:50%}.ct-lb .zur{left:12px;top:50%}',
    '@media(prefers-reduced-motion:reduce){.ct *{transition:none!important;scroll-behavior:auto!important}}',
    '.ct-laedt{color:var(--ct-grau);font-size:15px}',
    '.ct h1,.ct h2,.ct h3{text-transform:none!important;text-align:left!important;color:var(--ct-text)!important;margin-top:0!important}',
    '.ct h1,.ct h2{font-family:"Londrina Solid",Inter,system-ui,sans-serif!important;font-weight:400!important;line-height:1.12!important;letter-spacing:.01em!important}',
    '.ct h3{font-family:Inter,system-ui,sans-serif!important;font-weight:600!important;line-height:1.2!important;letter-spacing:-.01em!important}',
    '.ct h1{font-size:54px!important}.ct h2{font-size:34px!important}.ct h3{font-size:20px!important}',
    '@media(max-width:767px){.ct h1{font-size:40px!important}.ct h2{font-size:28px!important}.ct h3{font-size:19px!important}}',
    '.ct-tag h3,.ct-uk h3{font-size:18px!important}.ct-region h3{color:#fff!important;font-size:22px!important}.ct-abschluss h2{font-size:24px!important}',
    '.ct-zwei h2{font-size:20px!important;font-weight:600!important;margin-top:28px!important}',
    '.ct-zwei h2,.ct-abschluss h2,.ct-cta-ruhig h2,.ct-cta-bild h2{font-family:Inter,system-ui,sans-serif!important;line-height:1.2!important;letter-spacing:-.01em!important}',
    '.ct-abschluss h2,.ct-cta-ruhig h2,.ct-cta-bild h2{font-weight:500!important}.ct-cta-ruhig h2{font-size:26px!important}',
    '@media(max-width:767px){.ct-cta-ruhig h2{font-size:22px!important}}',
    '.ct-zitate,.ct-zitate *{text-align:center!important}',
    '.ct-alt a,.ct-zitat-wer a,.ct-akk a,.ct-seite p a{color:var(--ct-oliv-d)!important;text-decoration:underline;text-underline-offset:2px}',
    '.ct-kachel>*{min-width:0}.ct-kachel strong,.ct-kachel p{overflow-wrap:break-word;hyphens:auto}',
    '@media(max-width:600px){.ct-kachel{padding:12px;gap:2px 10px;grid-template-columns:18px 1fr}.ct-kachel .ct-ico{width:18px;height:18px}.ct-kachel strong{font-size:14px!important;line-height:1.3}.ct-kachel small{font-size:12px}.ct-kachel p{font-size:13.5px}}',
    '.ct-karte{background:transparent!important;mix-blend-mode:multiply}',
    '.ct-zeit{display:flex;align-items:center;gap:6px;font-size:13.5px;color:var(--ct-oliv-d);font-weight:500;line-height:1.35}.ct-zeit .ct-ico{width:15px;height:15px}',
    '.ct-uk-spur .ct-uk{flex:0 0 calc((100% - 32px)/3);scroll-snap-align:start}@media(max-width:959px){.ct-uk-spur .ct-uk{flex-basis:calc((100% - 16px)/2)}}@media(max-width:600px){.ct-uk-spur .ct-uk{flex-basis:86%}}',
    '.ct-reihe{display:flex;align-items:center;gap:16px}.ct-reihe figure{flex:1 1 0;margin:0;cursor:zoom-in;min-width:0}.ct-reihe img{width:100%;display:block;border-radius:var(--ct-radius)}@media(max-width:600px){.ct-reihe{flex-wrap:wrap;gap:10px}.ct-reihe figure{flex:0 0 calc(50% - 5px)}}',
    '.ct-reihe.drei{flex-wrap:wrap}.ct-reihe.drei figure{flex:0 0 calc((100% - 32px) / 3)}',
    '.ct-hoch{position:fixed;right:24px;bottom:24px;z-index:899;width:44px;height:44px;border-radius:50%;border:1px solid var(--ct-linie);background:var(--ct-weiss);color:var(--ct-oliv-d);display:grid;place-items:center;cursor:pointer;padding:0;box-shadow:0 4px 14px rgba(58,58,51,.12);opacity:0;pointer-events:none;transition:opacity .3s,bottom .3s}.ct-hoch.zeigen{opacity:1;pointer-events:auto}.ct-hoch.hoch{bottom:104px}.ct-hoch .ct-ico{transform:rotate(90deg)}@media(max-width:767px){.ct-hoch{right:16px;bottom:16px}.ct-hoch.hoch{bottom:84px}}',
    '.ct-tag .ct-label{font-size:15px;letter-spacing:0;text-transform:none;font-weight:500;color:var(--ct-oliv)}',
    '.ct-mehrteil{display:flex;flex-direction:column;gap:10px}',
    '.ct-mahl-k{color:var(--ct-grau);font-size:13.5px;white-space:nowrap}',
    '.ct-spur.zu .ct-txt{flex:0 0 auto;max-height:7.6em;overflow:hidden;-webkit-mask-image:linear-gradient(#000 40%,transparent);mask-image:linear-gradient(#000 40%,transparent)}',
    '.ct-spur.zu .ct-mehrteil{display:none}',
    '.ct-mehr-btn{align-self:center;margin-top:auto;border:1px solid var(--ct-linie);background:var(--ct-weiss);border-radius:8px;padding:8px 18px;font:inherit;font-size:14px;font-weight:500;letter-spacing:.06em;text-transform:uppercase;color:var(--ct-text);display:inline-flex;gap:10px;align-items:center;cursor:pointer}',
    '.ct-spur:not(.zu) .ct-mehr-btn{margin-top:8px}.ct-mehr-btn .ct-ico{width:14px;height:14px;color:var(--ct-terra);transform:rotate(90deg);transition:transform .2s}.ct-spur:not(.zu) .ct-mehr-btn .ct-ico{transform:rotate(-90deg)}',
    '.ct-legende{font-size:13.5px;color:var(--ct-grau);margin:10px 0 0}',
    '.ct-uk img{aspect-ratio:4/3!important;object-position:center}.ct-uk h3{font-size:19px!important}.ct-uk-body{padding:18px 20px 20px}',
    '.ct-mehrteil .ct-zeit{border-top:1px solid var(--ct-linie);padding-top:10px;margin-top:2px}',
    '.ct-spur-huelle{position:relative}',
    '.ct-pfeile-ueber{position:absolute;inset:0;pointer-events:none;display:flex;justify-content:space-between;align-items:center;margin:0 -22px}',
    '.ct-pfeile-ueber .ct-pfeil{pointer-events:auto;width:44px;height:44px;box-shadow:0 4px 14px rgba(58,58,51,.16)}',
    '.ct-pfeile-ueber .ct-pfeil:disabled{opacity:0;pointer-events:none}',
    '@media(max-width:767px){.ct-pfeile-ueber{display:none}}',
    '.ct-schluss{font-family:Georgia,"Times New Roman",serif;font-style:italic;font-size:18px;line-height:1.5;color:var(--ct-text);margin:0 0 10px!important}',
    '.ct-cta-ruhig{background:var(--ct-oliv-h);border-radius:16px;padding:32px 36px;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:20px 40px;align-items:center}.ct-cta-ruhig h2{margin-bottom:6px!important}',
    '.ct-cta-unter{font-size:18px!important;color:var(--ct-grau);margin:0 0 12px!important}.ct-cta-ruhig p{margin:0;font-size:16px}',
    '.ct-cta-rechts{display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center}',
    '.ct-raster.eins{display:block;aspect-ratio:2.2/1}.ct-raster.eins img{height:100%}.ct-raster.eins+.ct-raster-dots{display:none!important}@media(max-width:767px){.ct-raster.eins{aspect-ratio:4/3}}',
    '.ct-karten.sp4{grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}.ct-karten.sp4 .ct-pk-body{padding:16px 18px 18px}.ct-karten.sp4 h3{font-size:18px!important}@media(max-width:959px){.ct-karten.sp4{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:600px){.ct-karten.sp4{grid-template-columns:minmax(0,1fr)}}',
    '.ct-chips{display:flex;flex-wrap:wrap;gap:8px}.ct-chip-r{display:inline-block;border:1px solid var(--ct-linie);background:var(--ct-weiss);color:var(--ct-text)!important;text-decoration:none!important;border-radius:99px;padding:7px 16px;font-size:15px}.ct-chip-r:hover{border-color:var(--ct-oliv)}.ct-chip-r.an{background:var(--ct-oliv);border-color:var(--ct-oliv);color:#fff!important}',
    '.ct-intro{max-width:760px;margin:16px 0 20px}',
    '.ct-rkarte{width:100%;height:auto;display:block}.ct-rkarte path{fill:#ecece3;stroke:#fff;stroke-linejoin:round}.ct-rkarte path.an{fill:#cfd197}.ct-rkarte circle{fill:var(--ct-oliv-d);stroke:none}.ct-rkarte text{font-family:Inter,system-ui,sans-serif;font-weight:600;fill:var(--ct-text);stroke:none}',
    '.ct-rzoom path.zoom{fill:#e3e5de;stroke:#fff}.ct-rzoom .mini path{fill:#cfcfc4;stroke:#fff;stroke-width:2.2}.ct-rzoom .mini path.an{fill:var(--ct-oliv)}.ct-rzoom .zgrenz path{fill:none;stroke:#fff}',
    '.ct-rzoom text.ort{font-weight:500}.ct-rzoom text.park{fill:var(--ct-oliv-d);font-weight:600}.ct-rzoom text.nr{fill:#8e8e85;font-weight:500}.ct-rzoom circle{fill:var(--ct-text)}',
    '.ct-region-kopf{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:24px 48px;align-items:center}@media(max-width:767px){.ct-region-kopf{grid-template-columns:minmax(0,1fr)}.ct-region-kopf [data-ct=regionskarte]{max-width:280px;width:100%;margin:0 auto}}',
    '.ct-kombi{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin-top:16px}.ct-kombi .op{color:var(--ct-grau);font-weight:600}.ct-kombi .summe{font-weight:600;color:var(--ct-terra)}',
    '.ct-linkkarten{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}@media(max-width:600px){.ct-linkkarten{grid-template-columns:minmax(0,1fr)}}',
    '.ct-linkkarte{display:block;border:1px solid var(--ct-linie);background:var(--ct-weiss);border-radius:14px;padding:20px 22px;text-decoration:none!important;color:var(--ct-text)!important;transition:box-shadow .2s}.ct-linkkarte:hover{box-shadow:0 8px 26px rgba(58,58,51,.1)}.ct-linkkarte b{display:block;font-size:18px;margin:4px 0 2px}.ct-linkkarte span{color:var(--ct-grau);font-size:15px}',
    '.ct-cta-frage{font-size:21px!important;line-height:1.4;font-weight:500;color:var(--ct-text);margin:0 0 10px!important;text-wrap:pretty}@media(max-width:767px){.ct-cta-frage{font-size:19px!important}}',
    '@media(max-width:767px){.ct-cta-ruhig{grid-template-columns:minmax(0,1fr);padding:24px}.ct-cta-rechts{align-items:flex-start;text-align:left}}',
    '.ct-cta-bild{position:relative;border-radius:16px;overflow:hidden;min-height:380px;display:flex;align-items:center;justify-content:center;text-align:center}',
    '.ct-cta-bild img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.ct-cta-bild:after{content:"";position:absolute;inset:0;background:linear-gradient(rgba(30,30,24,.5),rgba(30,30,24,.68))}.ct-cta-bild-inhalt{text-shadow:0 1px 8px rgba(0,0,0,.35)}',
    '.ct-cta-bild-inhalt{position:relative;z-index:1;padding:48px 24px;max-width:640px;color:#fff;display:flex;flex-direction:column;align-items:center;gap:14px}',
    '.ct-cta-bild h2{color:#fff!important;text-align:center!important;font-size:30px!important}.ct-cta-bild p{margin:0;font-size:18px;color:#fff;line-height:1.5}.ct-cta-bild small{font-size:14px;color:#fff;opacity:.85}',
    '@media(max-width:767px){.ct-cta-bild h2{font-size:24px!important}.ct-cta-bild{min-height:320px}}',
    '.ct-reihe-m{display:none}@media(max-width:600px){.ct-reihe{display:none!important}.ct-reihe-m{display:flex;gap:10px;align-items:flex-start}.ct-reihe-m>div{flex:1;min-width:0;display:flex;flex-direction:column;gap:10px}.ct-reihe-m figure{margin:0;cursor:zoom-in}.ct-reihe-m img{width:100%;display:block;border-radius:var(--ct-radius)}}',
    '.ct-taginfo{margin:0;border-top:1px solid var(--ct-linie);padding-top:12px;font-size:13.5px;line-height:1.55;color:var(--ct-grau);display:grid;gap:1px}.ct-taginfo dt{display:inline;font-weight:600;color:var(--ct-text)}.ct-taginfo dd{display:inline;margin:0}.ct-taginfo a{color:var(--ct-oliv-d)!important;text-decoration:none}.ct-taginfo a:hover{text-decoration:underline}',
    '.ct-stil2{--ct-radius:7px}.ct-stil2 .ct-preisbox,.ct-stil2 .ct-tag,.ct-stil2 .ct-uk,.ct-stil2 .ct-pk,.ct-stil2 .ct-region,.ct-stil2 .ct-abschluss,.ct-stil2 .ct-cta-ruhig,.ct-stil2 .ct-linkkarte,.ct-stil2 .ct-btn,.ct-stil2 .ct-mehr-btn,.ct-stil2 .ct-chip,.ct-stil2 .ct-chip-r,.ct-stil2 .ct-etappen button,.ct-stil2 .ct-thumbs button{border-radius:7px!important}',
    '.ct-stil2 .ct-titel .ct-label{display:none}.ct-stil2 .ct-eckdaten .ct-chip:not(:first-child){display:none}',
    '@media(min-width:768px){.ct-stil2 .ct-raster:not(.eins){aspect-ratio:auto;grid-template-columns:58.5% 1fr;grid-template-rows:1fr 1fr}.ct-stil2 .ct-raster:not(.eins)>:first-child{aspect-ratio:1/1;height:auto}.ct-stil2 .ct-raster:not(.eins)>:not(:first-child){contain:size;height:100%;min-height:0}}',
    '.ct-stil2 .ct-thumbs{grid-template-columns:minmax(0,1fr)}.ct-stil2 .ct-thumbs button{aspect-ratio:3/4}.ct-stil2 .ct-thumbs .mehr{inset:auto 10px 10px auto;padding:5px 12px;border-radius:99px;font-size:14px;background:rgba(40,40,34,.72)}',
    '.ct-tf{position:relative;margin-top:6px}.ct-tf-spur{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;overscroll-behavior-x:contain;scrollbar-width:none;border-radius:7px}.ct-tf-spur::-webkit-scrollbar{display:none}',
    '.ct-tf-spur button{flex:0 0 100%;min-width:0;padding:0;border:0;margin:0;background:none;position:relative;display:block;aspect-ratio:9/16;overflow:hidden;cursor:zoom-in;scroll-snap-align:start;scroll-snap-stop:always;text-align:left}.ct-tf-spur img{width:100%;height:100%;object-fit:cover;display:block}',
    '.ct-tf-txt{position:absolute;left:0;right:0;bottom:0;padding:48px 14px 14px;background:linear-gradient(rgba(25,25,20,0),rgba(25,25,20,.8));color:#fff;font:500 14px/1.4 Inter,system-ui,sans-serif}',
    '.ct-tf-zahl{position:absolute;top:10px;right:10px;padding:4px 11px;border-radius:99px;font-size:13px;font-weight:600;line-height:1.4;color:#fff;background:rgba(40,40,34,.72);pointer-events:none}',
    '.ct-tf-pf{position:absolute;top:50%;margin-top:-18px;width:36px;height:36px;padding:0;border:0;border-radius:50%;background:rgba(255,255,255,.88);color:var(--ct-oliv-d);display:grid;place-items:center;cursor:pointer}.ct-tf-pf[data-r="-1"]{left:8px}.ct-tf-pf[data-r="1"]{right:8px}.ct-tf-pf:disabled{opacity:0;pointer-events:none}',
    '.ct-stil2 .ct-legende{text-align:center;margin-top:14px}.ct-stil2 .ct-spur-huelle:has(.ct-spur.zu)+.ct-legende{display:none}',
    '.ct-stil2 .ct-abschnitt:has([data-ct=unterkuenfte]){display:none}',
    '.ct-stil2 .ct-pk .ct-label{font-weight:400}.ct-stil2 .ct-weiter{color:var(--ct-text)!important;font-weight:400}.ct-stil2 .ct-weiter .pf{color:var(--ct-terra)}',
    '.ct-gruen{--ct-oliv-h:#F0F0DC}',
    '.ct-linkkarte.bild{position:relative;overflow:hidden;min-height:200px;display:flex;flex-direction:column;justify-content:flex-end;padding:22px 24px;border:0;background:#3a3a33 var(--bild) center/cover no-repeat;color:#fff!important}',
    '.ct-linkkarte.bild:before{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(24,24,18,.2) 0%,rgba(24,24,18,.72) 100%);transition:background .25s}.ct-linkkarte.bild:hover:before{background:linear-gradient(180deg,rgba(24,24,18,.3) 0%,rgba(24,24,18,.8) 100%)}',
    '.ct-linkkarte.bild>*{position:relative}.ct-linkkarte.bild .ct-label{color:#fff;display:flex;align-items:center;gap:8px}.ct-linkkarte.bild .ct-label .ct-ico{width:18px;height:18px}',
    '.ct-linkkarte.bild b{color:#fff;font-size:20px;margin:6px 0 4px}.ct-linkkarte.bild span:not(.ct-label){color:rgba(255,255,255,.88)}',
    '.ct-karten.k-vier{grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}.ct-karten.k-vier .ct-pk-body{padding:14px 16px 16px}.ct-karten.k-vier h3{font-size:17px!important}.ct-karten.k-vier p{font-size:14.5px}',
    '@media(max-width:1099px){.ct-karten.k-vier{grid-template-columns:repeat(3,minmax(0,1fr))}}@media(max-width:959px){.ct-karten.k-vier{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:600px){.ct-karten.k-vier{grid-template-columns:minmax(0,1fr)}}',
    '.ct-karten.k-rr{grid-template-columns:minmax(0,1fr);gap:24px}.ct-karten.k-rr .ct-pk{display:grid;grid-template-columns:52% minmax(0,1fr);align-items:stretch}.ct-karten.k-rr .ct-pk img{order:0;height:100%;min-height:300px;aspect-ratio:auto;object-fit:cover}.ct-karten.k-rr .ct-pk-body{order:1;padding:32px 36px;justify-content:center}.ct-karten.k-rr h3{font-size:26px!important}.ct-karten.k-rr p{font-size:16px;flex:0}',
    '@media(min-width:768px){.ct-karten.k-quer{grid-template-columns:minmax(0,1fr);gap:24px}.ct-karten.k-quer .ct-pk{display:grid;grid-template-columns:minmax(0,38%) minmax(0,1fr);align-items:center}.ct-karten.k-quer .ct-pk-body{padding:28px 40px;justify-content:center}.ct-karten.k-quer h3{font-size:24px!important}.ct-karten.k-quer p{font-size:16px;flex:0}}',
    '.ct-variante{font-size:13px;letter-spacing:.06em;text-transform:uppercase;color:var(--ct-grau);margin:48px 0 12px;padding-top:16px;border-top:1px dashed var(--ct-linie)}',
    '.ct-pk-bild{position:relative;overflow:hidden}.ct-slogan,.ct-tagline,.ct-pk .k-orte{display:none}',
    '.ct-reveal{display:none}',
    '.ks-r .ct-pk,.ct-stil2 .ks-r .ct-pk{border:0;border-radius:10px!important;overflow:visible;box-shadow:0 6px 24px rgba(58,58,51,.08),0 1px 3px rgba(58,58,51,.04);transition:none}.ks-r .ct-pk:hover{box-shadow:0 6px 24px rgba(58,58,51,.08),0 1px 3px rgba(58,58,51,.04)}',
    '.ks-r .ct-pk-bild{aspect-ratio:1/1;border-radius:10px;overflow:hidden;isolation:isolate;box-shadow:0 7px 9px -6px rgba(30,30,22,.5),0 2px 4px rgba(30,30,22,.08)}.ks-r .ct-pk-bild img{height:100%;transform:none!important;transition:none}',
    '.ks-r .ct-reveal{display:flex;flex-direction:column;position:absolute;inset:0;background:rgba(138,139,18,.94);color:#fff;pointer-events:none;transform:translateY(calc(100% - 31px));transition:transform 1.7s cubic-bezier(.45,0,.2,1)}',
    '.ks-r .ct-rv-slogan{flex:none;height:31px;padding:0 14px;font-size:14px;font-weight:400;line-height:31px;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.ks-r .ct-rv-karte{flex:1;min-height:0;position:relative;opacity:0;transition:opacity .5s ease}.ks-r .ct-mk{position:absolute;inset:0;width:100%;height:100%;display:block;overflow:visible}',
    '.ks-r .ct-rv-fuss{flex:none;position:relative;min-height:46px;display:flex;align-items:center;justify-content:center;padding:4px 50px 10px;font-size:12.5px;font-weight:500;letter-spacing:.02em;line-height:1.35;text-align:center;opacity:0;transition:opacity .5s ease}',
    '.ks-r .ct-rv-lage{position:absolute;left:14px;bottom:10px;width:24px}.ks-r .ct-rv-lage svg{display:block;width:100%;height:auto}',
    '.ks-r .ct-pk.ist-aktiv .ct-reveal,.ks-r .ct-pk:focus-visible .ct-reveal{transform:none}.ks-r .ct-pk.ist-aktiv .ct-rv-karte,.ks-r .ct-pk:focus-visible .ct-rv-karte{opacity:1;transition:opacity .9s ease .75s}.ks-r .ct-pk.ist-aktiv .ct-rv-fuss,.ks-r .ct-pk:focus-visible .ct-rv-fuss{opacity:1;transition:opacity .9s ease .95s}',
    '@media(hover:hover){.ks-r .ct-pk:hover .ct-reveal{transform:none}.ks-r .ct-pk:hover .ct-rv-karte{opacity:1;transition:opacity .9s ease .75s}.ks-r .ct-pk:hover .ct-rv-fuss{opacity:1;transition:opacity .9s ease .95s}}',
    '.ct-mk .weg{fill:none;stroke:#fff;stroke-width:2.2;stroke-dasharray:.1 5.4;stroke-linecap:round;stroke-linejoin:round}.ct-mk .boot{stroke-dasharray:6 3.5 .1 3.5}.ct-mk .fein{stroke-width:1.6;stroke-dasharray:.1 3.6}.ct-mk .flug{fill:none;stroke:#fff;stroke-opacity:.55;stroke-width:1.3;stroke-dasharray:5 4;stroke-linecap:round}.ct-mk .flz{fill:#fff;fill-opacity:.8}',
    '.ct-mk-land .land{fill:#fff;fill-opacity:.2;stroke:#fff;stroke-opacity:.3;stroke-width:1.5;stroke-linejoin:round}.ct-mk-land .weg{stroke-width:5;stroke-dasharray:.2 11}.ct-mk-land .flug{stroke-width:2.8;stroke-dasharray:10 8;stroke-opacity:.7}.ct-mk-land .boot{stroke-dasharray:12 7 .2 7}.ct-mk-land .pkt.start{fill:none;stroke:#fff;stroke-width:4}',
    '.ct-mk .pkt{fill:#fff}.ct-mk .fh{fill:none;stroke:#fff;stroke-width:1.4}.ct-mk text{fill:#fff;font-family:Inter,system-ui,sans-serif;font-weight:600;font-size:12.5px}',
    '@media(prefers-reduced-motion:reduce){.ks-r .ct-reveal,.ks-r .ct-rv-karte,.ks-r .ct-rv-fuss{transition:none!important}}.ks-r .k-kicker,.ks-r .k-orte{display:none!important}',
    '.ks-r .pk-fest .ct-reveal{transform:translateY(calc(100% - 31px))!important;transition:none!important}',
    '.ct-ablauf{list-style:none;margin:0;padding:0}.ct-ablauf li{display:grid;grid-template-columns:150px minmax(0,1fr);position:relative;margin:0}',
    '.ct-ablauf li::before{content:"";position:absolute;left:143px;top:3px;width:16px;height:16px;border-radius:50%;background:var(--ct-weiss);border:3px solid var(--ct-oliv);box-sizing:border-box}',
    '.ct-ablauf li.ohne-zeit::before{left:146px;top:6px;width:10px;height:10px;border:0;background:var(--ct-oliv)}',
    '.ct-ab-zeit{padding:1px 24px 0 0;text-align:right;font-size:14px;font-weight:600;line-height:1.45;color:var(--ct-oliv-d)}',
    '.ct-ab-inhalt{border-left:2px solid var(--ct-linie);margin-left:0;padding:0 0 26px 26px}.ct-ablauf li:last-child .ct-ab-inhalt{border-left-color:transparent;padding-bottom:0}',
    '.ct-ab-inhalt strong{display:block;font-size:18px;line-height:1.4;color:var(--ct-text);margin-bottom:4px}.ct-ab-inhalt p{margin:0!important}',
    '@media(max-width:599px){.ct-ablauf li{grid-template-columns:minmax(0,1fr)}.ct-ablauf li::before{left:-7px}.ct-ablauf li.ohne-zeit::before{left:-4px}.ct-ab-zeit{text-align:left;padding:0 0 2px 26px;border-left:2px solid var(--ct-linie);font-size:13px}.ct-ab-zeit:empty{display:none}.ct-ablauf li:last-child .ct-ab-zeit{border-left-color:var(--ct-linie)}}',
    '.ct-pk-sprache{display:flex;align-items:center;gap:6px;margin-top:2px}.ct-pk-sprache .ct-ico{width:16px;height:16px;color:var(--ct-oliv)}',
    '.ct-pk .k-orte{align-items:flex-start;gap:6px;line-height:1.4}.ct-pk .k-orte .ct-ico{flex:none;width:14px;height:14px;margin-top:1px}',
    '.ks-a .k-kicker,.ks-b .k-kicker,.ks-c .k-kicker,.ks-d .k-kicker,.ks-e .k-kicker{display:none}.ks-a .k-orte,.ks-b .k-orte,.ks-c .k-orte,.ks-d .k-orte{display:flex}',
    '.ct-slogan small{display:none}.ks-a .ct-slogan,.ks-e .ct-slogan{display:block;position:absolute;left:0;right:0;bottom:0;background:rgba(140,140,20,.93);background:color-mix(in srgb,var(--ct-oliv) 93%,transparent);color:#fff;text-align:center;font-size:15px;font-weight:500;line-height:1.35;padding:11px 16px}',
    '.ks-e .ct-slogan{padding:12px 16px 13px}.ks-e .ct-slogan small{display:block;font-size:13px;font-weight:400;line-height:1.35;margin-top:4px;opacity:.95}',
    '.ks-b .ct-slogan{display:block;position:absolute;left:0;right:0;bottom:0;padding:56px 18px 14px;background:linear-gradient(rgba(24,24,18,0),rgba(24,24,18,.78));color:#fff;font-size:19px;font-weight:500;line-height:1.3;text-shadow:0 1px 3px rgba(0,0,0,.35)}.ks-b .k-orte{text-transform:none;letter-spacing:0;font-size:14px;color:var(--ct-grau)}',
    '.ks-c .ct-slogan{display:block;position:absolute;left:14px;bottom:14px;max-width:calc(100% - 28px);background:var(--ct-oliv);color:#fff;font-size:14px;font-weight:500;line-height:1.3;padding:7px 14px;border-radius:99px;box-shadow:0 2px 10px rgba(0,0,0,.18)}',
    '.ks-d .ct-tagline{display:block;font-family:Georgia,"Times New Roman",serif;font-style:italic;font-size:18px;line-height:1.35;color:var(--ct-text);margin:-2px 0 2px}',
    '.ks-a1 .k-kicker,.ks-a2 .k-kicker,.ks-b1 .k-kicker,.ks-b2 .k-kicker{display:none}.ks-a1 .k-orte,.ks-a2 .k-orte,.ks-b1 .k-orte{display:flex;text-transform:none;letter-spacing:0;font-size:13px}',
    '.ks-a1 .ct-slogan{display:block;position:absolute;left:0;right:0;bottom:0;background:rgba(140,140,20,.93);background:color-mix(in srgb,var(--ct-oliv) 93%,transparent);color:#fff;text-align:center;font-size:15px;font-weight:500;line-height:1.3;padding:6px 14px}',
    '.ks-a2 .ct-slogan{display:block;position:absolute;left:0;right:0;bottom:0;background:rgba(0,0,0,.4);color:#fff;text-align:center;font-size:12px;font-weight:500;text-transform:uppercase;letter-spacing:.08em;line-height:1.3;padding:7px 12px}',
    '.ks-b1 .ct-slogan,.ks-b2 .ct-slogan{display:block;position:absolute;left:0;right:0;bottom:0;padding:44px 16px 9px;background:linear-gradient(rgba(24,24,18,0),rgba(24,24,18,.66));color:#fff;text-align:center;font-size:15px;font-weight:500;line-height:1.3;text-shadow:0 1px 3px rgba(0,0,0,.4)}',
    '.ct-ks-wahl{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:0 0 18px;font-size:14px;color:var(--ct-grau)}.ct-ks-wahl button{font:inherit;font-size:14px;border:1px solid var(--ct-linie);background:var(--ct-weiss);color:var(--ct-text);border-radius:99px;padding:6px 14px;cursor:pointer}.ct-ks-wahl button.on{background:var(--ct-oliv);border-color:var(--ct-oliv);color:#fff}',
    '.ct-route{display:flex;gap:8px;align-items:flex-start;font-size:14.5px;line-height:1.5;color:var(--ct-text);margin:2px 0 12px}.ct-route .ct-ico{flex:none;width:16px;height:16px;margin-top:3px;color:var(--ct-oliv)}',
    '@media(max-width:767px){.ct-karten.k-rr .ct-pk{display:flex}.ct-karten.k-rr .ct-pk img{order:0;min-height:0;height:auto;aspect-ratio:3/2}.ct-karten.k-rr .ct-pk-body{padding:18px 20px 20px}.ct-karten.k-rr h3{font-size:21px!important}}',
    '.ct-mix .j-header h1,.ct-mix .j-header h2,.ct-mix .j-header h3{text-transform:none!important;text-align:left!important;color:var(--ct-text)!important;text-wrap:balance}',
    '.ct-mix .j-header h1,.ct-mix .j-header h2{font-family:"Londrina Solid",Inter,system-ui,sans-serif!important;font-weight:400!important;line-height:1.12!important;letter-spacing:.01em!important}',
    '.ct-mix .j-header h3,.ct-mix .j-hgrid .j-header h2{font-family:Inter,system-ui,sans-serif!important;font-weight:600!important;line-height:1.2!important;letter-spacing:-.01em!important}',
    '.ct-mix .j-header h1{font-size:54px!important;margin:8px 0 0!important}',
    '.ct-mix .j-header h2{font-size:34px!important;margin:64px 0 24px!important}',
    '.ct-mix .j-header h3{font-size:20px!important;margin:0!important}',
    '.ct-mix .j-hgrid .j-header h2{font-size:20px!important;margin:28px 0 14px!important}',
    '@media(max-width:767px){.ct-mix .j-header h1{font-size:40px!important}.ct-mix .j-header h2{font-size:28px!important;margin:48px 0 20px!important}}',
    '.ct-mix .j-text,.ct-mix .j-text p,.ct-mix .j-text li{font-family:Inter,system-ui,-apple-system,"Segoe UI",sans-serif!important;font-size:18px!important;line-height:1.65!important;color:var(--ct-text)!important;text-align:left!important}',
    '.ct-mix .j-text{max-width:760px}.ct-mix .j-text p{margin:0 0 12px!important}.ct-mix .j-text a,.ct-mix .ct-akk a{color:var(--ct-oliv-d)!important;text-decoration:underline;text-underline-offset:2px}',
    '.ct-mix .ct-akk-inhalt,.ct-mix .ct-akk-inhalt p,.ct-mix .ct-akk-inhalt li{font-size:17px!important}',
    '@media(max-width:767px){:root .ct-mix .j-text,:root .ct-mix .j-text p,:root .ct-mix .j-text li{font-size:17px!important}:root .ct-mix .ct-akk-inhalt,:root .ct-mix .ct-akk-inhalt p,:root .ct-mix .ct-akk-inhalt li,:root .ct-akk .ct-akk-inhalt{font-size:16px!important}:root .ct-mix .j-header h3,:root .ct-mix .j-text h3,:root .ct-mix .j-hgrid .j-header h2,:root .ct-zwei h2,:root .ct-titel .ct-unter{font-size:19px!important}:root .ct-cta-unter,:root .ct-linkkarte b,:root .ct-ab-inhalt strong{font-size:17px!important}}',
    '.ct-mix .j-hgrid:has([data-ct=preisbox]){display:flex;gap:48px;align-items:stretch;margin-top:40px}',
    '.ct-mix .j-hgrid:has([data-ct=preisbox])>.cc-m-hgrid-column{float:none!important;width:auto!important;flex:1 1 0;min-width:0;margin:0!important;padding:0!important}',
    '.ct-mix .j-hgrid:has([data-ct=preisbox])>.cc-m-hgrid-column:has([data-ct=preisbox]){flex:0 0 330px}',
    '.ct-mix .j-hgrid:has([data-ct=preisbox])>.cc-m-hgrid-separator,.ct-mix .j-hgrid:has([data-ct=preisbox])>.cc-m-hgrid-separator-wrapper{display:none!important}',
    '@media(min-width:960px){.ct-mix .cc-m-hgrid-column:has([data-ct=preisbox])>*{position:sticky;top:calc(var(--ct-kopf,' + (CFG.stickyTop - 20) + 'px) + 20px)}.ct-mix [data-ct=preisbox] .ct-preisbox{position:static}}',
    '@media(max-width:959px){.ct-mix .j-hgrid:has([data-ct=preisbox]){flex-direction:column;gap:32px}.ct-mix .j-hgrid:has([data-ct=preisbox])>.cc-m-hgrid-column{flex:none!important}}',
    '.ct-mix .j-hgrid:has([data-ct=preisbox])>.cc-m-hgrid-overlay,.ct-mix .j-hgrid:has([data-ct=preisbox])>.cc-clear{display:none!important}',
    '.ct-mix .ct-abstand{margin-top:64px}@media(max-width:767px){.ct-mix .ct-abstand{margin-top:48px}}',
    '.j-gallery:has(+.j-htmlCode [data-quelle=galerie]){display:none!important}',
    '.ct-mix .ct-abstand-k{margin-top:32px}.ct-mix .j-hgrid .j-text p:first-child strong{font-size:18px;font-weight:600}',
    '.ct-mix .j-hgrid:has([data-ct=regionskarte]){display:flex;gap:48px;align-items:center;margin-top:8px}',
    '.ct-mix .j-hgrid:has([data-ct=regionskarte])>.cc-m-hgrid-column{float:none!important;width:auto!important;flex:1 1 0;min-width:0;margin:0!important;padding:0!important}',
    '.ct-mix .j-hgrid:has([data-ct=regionskarte])>.cc-m-hgrid-column:has([data-ct=regionskarte]){flex:0 0 380px}',
    '.ct-mix .j-hgrid:has([data-ct=regionskarte])>.cc-m-hgrid-separator,.ct-mix .j-hgrid:has([data-ct=regionskarte])>.cc-m-hgrid-overlay,.ct-mix .j-hgrid:has([data-ct=regionskarte])>.cc-clear{display:none!important}',
    '@media(max-width:767px){.ct-mix .j-hgrid:has([data-ct=regionskarte]){flex-direction:column;align-items:stretch;gap:24px}.ct-mix .j-hgrid:has([data-ct=regionskarte])>.cc-m-hgrid-column{flex:none!important}.ct-mix [data-ct=regionskarte]{max-width:340px;margin:0 auto}}',
    '.ct-mix .j-hgrid:has([data-ct=regionskarte]) .j-text{max-width:760px;margin:12px 0 4px}',
    '.ct-mix .j-module:has(.ct-einl-voll)+.j-header :is(h1,h2):after{content:"";display:block;height:1px;background:var(--ct-linie);margin:18px 0 6px}',
    '.ct-mix .j-module:has(.ct-einl-voll)+.j-header+.j-text{max-width:none}',
    '.ct-mix .j-module:has(.ct-einl-voll)+.j-header+.j-text p{text-align:justify!important;-webkit-hyphens:auto;hyphens:auto}',
    '.ct-mix .j-module:has(.ct-einl-voll)+.j-header+.j-text h2{font-family:Inter,system-ui,sans-serif!important;font-size:24px!important;font-weight:500!important;line-height:1.25!important;letter-spacing:-.01em!important;text-transform:none!important;text-align:left!important;color:var(--ct-text)!important;margin:30px 0 12px!important}',
    '@media(max-width:767px){.ct-mix .j-module:has(.ct-einl-voll)+.j-header+.j-text p{text-align:left!important}.ct-mix .j-module:has(.ct-einl-voll)+.j-header+.j-text h2{font-size:20px!important}}',
    '.ct-akk-hinweis{font-size:13px;color:var(--ct-grau);border:1px dashed var(--ct-linie);border-radius:7px;padding:8px 12px}',
    '.ct-mix .jtpl-main{overflow:visible;overflow:clip;display:flow-root}',
    '.ct-mix .jtpl-section-main,.ct-mix .jtpl-footer__inner,.ct-mix .jtpl-section-aside__inner{max-width:1200px!important}',
    '.ct-mix .cc-FloatingButtonBarContainer{display:none!important}',
    '.ct-mix .ct-bc .j-nav-variant-breadcrumb{display:block!important}',
    '@media(max-width:767px){.ct-mix:has([data-ct=anfrage-leiste]) .Mail{display:none!important}}',
    '.ct-mix .j-module:has(>[data-ct=sprungnavi]),.ct-mix .j-htmlCode:has([data-ct=sprungnavi]){position:sticky;top:var(--ct-kopf,0px);z-index:50;margin-top:28px;padding-top:0!important;padding-bottom:0!important}',
    '@media(max-width:767px){.ct-mix .j-htmlCode:has([data-ct=sprungnavi]){margin-top:20px}}',
    '.ct-sprung{display:flex;gap:4px 30px;overflow-x:auto;overflow-y:hidden;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;scrollbar-width:none;background:var(--ct-flaeche);border-bottom:1px solid var(--ct-linie);margin:0;padding:0 2px;transition:box-shadow .3s}.ct-sprung::-webkit-scrollbar{display:none}',
    '.ct-sprung.klebt{box-shadow:0 8px 16px -12px rgba(58,58,51,.28)}',
    '.ct-sprung a{flex:none;font-size:15px;font-weight:500;color:var(--ct-grau)!important;text-decoration:none!important;padding:14px 0 12px;border-bottom:2px solid transparent;margin-bottom:-1px;white-space:nowrap;transition:color .2s,border-color .2s}',
    '.ct-sprung a:hover{color:var(--ct-text)!important}.ct-sprung a.an{color:var(--ct-text)!important;border-bottom-color:var(--ct-oliv)}',
    '@media(max-width:767px){.ct-sprung{gap:22px;padding:0 16px;margin-left:-16px;margin-right:-16px}.ct-sprung a{font-size:14px;padding:12px 0 10px}}',
    '@media(min-width:960px){.ct-hat-sprung .cc-m-hgrid-column:has([data-ct=preisbox])>*{top:calc(var(--ct-kopf,0px) + var(--ct-sprung-h,0px) + 20px)!important}}',
    '.ct-etl{margin-top:48px}.ct-etl .ct-label{margin-bottom:12px}@media(max-width:767px){.ct-etl{margin-top:36px}}',
    '.ct-etl-reihe{display:flex;gap:4px;align-items:flex-start}',
    '.ct-etl-seg{flex:var(--n) 1 0;min-width:0;border:0;background:none;padding:0;text-align:left;font:inherit;color:var(--ct-text);cursor:pointer}',
    '.ct-etl-seg i{display:block;height:8px;background:var(--ct-oliv);border-radius:2px;transition:background .2s}',
    '.ct-etl-seg:first-child i{border-radius:99px 2px 2px 99px}.ct-etl-seg:last-child i{border-radius:2px 99px 99px 2px}',
    '.ct-etl-seg:hover i,.ct-etl-seg:focus-visible i{background:var(--ct-oliv-d)}',
    '.ct-etl-seg b{display:block;font-size:15.5px;font-weight:600;margin-top:10px;line-height:1.3;overflow-wrap:anywhere}',
    '.ct-etl-seg small{display:block;font-size:13.5px;color:var(--ct-grau);line-height:1.35;margin-top:2px}',
    '.ct-etl .ct-etl-fuss{font-size:13.5px;color:var(--ct-grau);margin:16px 0 0!important}',
    '@media(max-width:600px){.ct-etl-seg b{font-size:13.5px}.ct-etl-seg small{font-size:12px}.ct-etl-seg .lang{display:none}.ct-etl-seg .sp{display:block;white-space:nowrap}}',
    '@media(min-width:601px){.ct-etl-seg .kurz{display:none}}',
    '.ct-bausteine .ct-bs-etappe{font-size:13.5px;color:var(--ct-grau);margin:0 0 8px 2px}.ct-bausteine .ct-bs-etappe b{color:var(--ct-oliv-d);font-weight:600}',
    '.ct-bausteine.ct-karten>div{display:flex;flex-direction:column;min-width:0}.ct-bausteine.ct-karten>div>.ct-pk{flex:1}',
    '@media(max-width:767px){.ct-mix .ct-bausteine.ct-karten{display:flex!important;grid-template-columns:none!important;gap:12px!important;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;padding-bottom:10px}.ct-bausteine.ct-karten::-webkit-scrollbar{display:none}.ct-mix .ct-bausteine.ct-karten>div{flex:0 0 80%;scroll-snap-align:start}}',
    '.ct-sterne{display:inline-flex;align-items:center;gap:1px;color:var(--ct-oliv);line-height:1}.ct-sterne .ct-st{width:13px;height:13px;fill:currentColor;stroke:none}.ct-sterne b{font-size:13px;font-weight:600;margin-left:2px}',
    '.ct-sterne.gross .ct-st{width:15px;height:15px}.ct-sterne.gross b{font-size:15px}',
    '.ct-ukk .ct-pk-bild{background:var(--ct-oliv-h)}.ct-ukk-leer{position:absolute;inset:0;display:grid;place-items:center;color:var(--ct-oliv)}.ct-ukk-leer .ct-ico{width:44px;height:44px;opacity:.5}',
    '.ct-ukk .ct-sterne{margin:-2px 0 2px}',
    '.ct-ukg+.ct-ukg{margin-top:56px}.ct-ukg{scroll-margin-top:calc(var(--ct-kopf,114px) + 24px)}',
    '.ct-ukg-kopf{margin-bottom:22px}.ct-ukg-kopf p{margin:6px 0 0!important;color:var(--ct-grau);font-size:16px}',
    '.ct .ct-ukg-ort{font-size:20px!important;margin:0 0 16px!important}.ct-ukg-mehr{display:inline-block;margin-top:20px}',
    '[data-ct="regionen-chips"]+[data-ct="uk-karten"]{margin-top:40px}@media(max-width:767px){[data-ct="regionen-chips"]+[data-ct="uk-karten"]{margin-top:28px}}',
    '.ct-uk-eck .ct-chip .ct-sterne{color:var(--ct-oliv-d)}.ct-stil2 .ct-uk-eck .ct-chip:not(:first-child){display:inline-flex}',
    '.ct-uk-info{background:var(--ct-weiss);border-radius:10px;padding:22px 24px;box-shadow:0 6px 24px rgba(58,58,51,.08),0 1px 3px rgba(58,58,51,.04)}',
    '.ct-uk-info dl{margin:14px 0 0;display:grid;gap:14px}.ct-uk-info dl>div{display:grid;grid-template-columns:22px 1fr;gap:1px 12px}',
    '.ct-uk-info .ct-ico{grid-row:1/3;width:20px;height:20px;color:var(--ct-oliv);margin-top:2px}.ct-uk-info dt{font-size:13px;color:var(--ct-grau);line-height:1.3}.ct-uk-info dd{margin:0;font-size:15.5px;font-weight:500;line-height:1.4}',
    '.ct-uk-maps{display:inline-flex;align-items:center;gap:6px;margin-top:18px;font-size:15px}.ct-uk-maps .ct-ico{width:15px;height:15px}',
    '.ct-uk-liste .ct-label{display:block;margin-bottom:14px}.ct-uk-liste ul{list-style:none!important;margin:0!important;padding:0!important;display:grid;gap:9px}',
    '.ct-uk-liste li{display:flex;align-items:center;gap:12px;margin:0!important;padding:0!important;font-size:15px;line-height:1.35}.ct-uk-liste li:before{content:none!important}',
    '.ct-uk-liste li .ct-ico{width:22px;height:22px;flex:none;color:var(--ct-oliv)}.ct-uk-liste strong{font-weight:600}.ct-uk-liste em{font-style:normal;color:var(--ct-grau)}',
    '@media(min-width:768px){.ct-uk-liste{border-left:1px solid var(--ct-linie);padding-left:28px;margin-left:8px}}',
    '@media(max-width:767px){.ct-uk-liste{border-top:1px solid var(--ct-linie);padding-top:22px;margin-top:6px}.ct-uk-liste.viele ul{grid-template-columns:1fr 1fr;column-gap:14px}.ct-uk-liste.viele li{font-size:14px;align-items:flex-start}}',
    '.ct-fakten-chips{display:flex;flex-wrap:wrap;gap:8px 10px;margin-top:4px}.ct-fakten-chips .ct-chip .ct-ico{width:17px;height:17px}',
    '.ct-fakten .ct-kachel.breit{grid-column:1/-1}',
    '@media(max-width:520px){.ct-kacheln.ct-fakten{grid-template-columns:1fr}}',
    '.ct-mix .j-text h3{font-family:Inter,system-ui,sans-serif!important;font-size:20px!important;font-weight:600!important;line-height:1.3!important;letter-spacing:-.01em!important;text-transform:none!important;text-align:left!important;color:var(--ct-text)!important;margin:28px 0 10px!important}',
    '.ct-mix .j-text h3:first-child{margin-top:0!important}',
    '.ct-kol-blick{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:40px;align-items:center}',
    '@media(max-width:959px){.ct-kol-blick{grid-template-columns:minmax(0,1fr);gap:28px}.ct-kol-blick [data-ct=regionskarte]{width:100%;max-width:320px;margin:0 auto}}',
    '.ct-chips-oben{margin:4px 0 8px}',
    '.ct-themen{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}',
    '@media(max-width:959px){.ct-themen{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:599px){.ct-themen{grid-template-columns:minmax(0,1fr);gap:12px}}',
    '.ct-thema{display:flex;flex-direction:column;gap:6px;background:var(--ct-weiss);border:1px solid var(--ct-linie);border-radius:var(--ct-radius);padding:20px 22px;color:var(--ct-text)!important;text-decoration:none!important;transition:border-color .2s}',
    'a.ct-thema:hover{border-color:var(--ct-oliv)}.ct-thema .ct-ico{width:26px;height:26px;color:var(--ct-oliv);margin-bottom:4px}',
    '.ct-thema strong{font-size:17px;font-weight:600;line-height:1.3}.ct .ct-thema p{font-size:15px;line-height:1.5;color:var(--ct-grau);margin:0}',
    '.ct-thema small{margin-top:auto;padding-top:8px;font-size:12px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--ct-oliv-d)}.ct-thema.leer small{color:var(--ct-grau);font-weight:500}',
    '.ct-collage{display:grid;gap:56px}',
    '.ct-col-zeile{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:44px;align-items:center;scroll-margin-top:calc(var(--ct-kopf,114px) + 24px)}',
    '.ct-col-bild{display:block}.ct-col-bild img{width:100%;height:auto;display:block;transition:transform 1.2s cubic-bezier(.22,.61,.36,1)}a.ct-col-bild:hover img{transform:scale(1.03)}',
    '.ct .ct-col-text h3{font-family:Inter,system-ui,sans-serif!important;font-size:26px!important;font-weight:300!important;letter-spacing:.08em!important;text-transform:uppercase;line-height:1.2!important;margin:0 0 14px!important}',
    '.ct .ct-col-text h3 a{color:inherit!important;text-decoration:none!important}.ct .ct-col-text p{margin:0 0 12px}.ct-col-mehr{display:inline-block;margin-top:4px}',
    '@media(max-width:767px){.ct-collage{gap:44px}.ct-col-zeile{grid-template-columns:minmax(0,1fr);gap:18px}.ct-col-bild{max-width:420px;margin:0 auto;width:100%}.ct .ct-col-text h3{font-size:22px!important}}',
    '.ct-str{position:relative}.ct-str-bahn{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;border-radius:var(--ct-radius)}.ct-str-bahn::-webkit-scrollbar{display:none}',
    '.ct-str figure{flex:0 0 100%;margin:0;position:relative;scroll-snap-align:start;aspect-ratio:1920/400;cursor:zoom-in}.ct-str img{width:100%;height:100%;object-fit:cover;display:block}',
    '.ct-str figcaption{position:absolute;left:0;bottom:0;max-width:85%;padding:5px 14px;font-size:13px;line-height:1.4;color:#fff;background:rgba(20,20,16,.45);border-top-right-radius:8px}',
    '.ct-str-p{position:absolute;top:50%;transform:translateY(-50%);width:40px;height:40px;border-radius:50%;border:0;background:rgba(255,255,255,.88);color:var(--ct-text);display:grid;place-items:center;cursor:pointer;opacity:0;transition:opacity .2s}.ct-str:hover .ct-str-p,.ct-str-p:focus-visible{opacity:1}.ct-str-p.zur{left:12px}.ct-str-p.vor{right:12px}',
    '.ct-str-dots{display:flex;justify-content:center;gap:6px;margin-top:10px}.ct-str-dots i{width:7px;height:7px;border-radius:50%;background:#cfcfc2}.ct-str-dots i.on{background:var(--ct-oliv)}',
    '@media(max-width:767px){.ct-str figure{aspect-ratio:2.4/1}.ct-str-p{display:none}.ct-str figcaption{font-size:12px;padding:4px 10px}}',
    '.ct-angebot{margin-top:28px}.ct-angebot>.ct-label{margin-bottom:14px}.ct-angebot .ct-link{display:inline-block;margin-top:14px;font-size:16px}.ct-angebot+[data-ct=streifen],.ct-mix [data-ct=streifen].ct-abstand-k{margin-top:40px}',
    '@media(max-width:767px){.ct-mix [data-wisch] .ct-karten{display:flex!important;grid-template-columns:none!important;gap:12px!important;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;padding-bottom:10px}.ct-mix [data-wisch] .ct-karten::-webkit-scrollbar{display:none}.ct-mix [data-wisch] .ct-karten>*{flex:0 0 80%;scroll-snap-align:start}}',
    '.ct-klima{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}.ct-klima figure{margin:0;background:var(--ct-weiss);border:1px solid var(--ct-linie);border-radius:var(--ct-radius);padding:14px 14px 10px;cursor:zoom-in}',
    '.ct-klima img{width:100%;height:auto;display:block}.ct-klima figcaption{font-size:14px;font-weight:500;text-align:center;margin-top:8px}',
    '@media(max-width:767px){.ct-klima{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.ct-klima figure{padding:8px 8px 6px}.ct-klima figcaption{font-size:13px}}',
    '.ct-klima.live{gap:0 32px}.ct-klima.live figure{background:none;border:0;border-radius:0;border-top:1px solid var(--ct-linie);padding:22px 0 18px}',
    '.ct .ct-kl-kopf{text-align:center;font-size:16px;line-height:1.45;margin:0 0 12px}.ct-klima.live figcaption{font-weight:400;font-size:15px;margin-top:10px}',
    '@media(max-width:767px){.ct-klima.live{gap:0 16px}.ct-klima.live figure{padding:16px 0 12px}.ct .ct-kl-kopf{font-size:14px}.ct-klima.live figcaption{font-size:13px}}',
    '.ct-mosaik{display:grid;gap:var(--gap,16px)}.ct-mos-r{display:flex;gap:var(--gap,16px)}.ct-mos-r figure{margin:0;min-width:0;height:100%;overflow:hidden;border-radius:var(--ct-radius);cursor:zoom-in}',
    '.ct-mos-r img{width:100%;height:100%;object-fit:cover;display:block}',
    '.ct-collage.live{gap:0}.ct-collage.live .ct-col-zeile{grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:4%;align-items:center;padding:52px 0;border-top:1px solid #d6d6cc}.ct-collage.live .ct-col-zeile:first-child{border-top:0;padding-top:36px}.ct-collage.live .ct-col-zeile:last-child{padding-bottom:44px}',
    '.ct .ct-collage.live .ct-col-text h3{font-family:"Londrina Solid",Inter,system-ui,sans-serif!important;font-weight:400!important;letter-spacing:.01em!important;text-transform:none;font-size:34px!important;line-height:1.12!important;margin:0 0 16px!important}.ct-collage.live .ct-hr{margin:0 0 18px}.ct .ct-collage.live .ct-col-text p{text-align:justify;-webkit-hyphens:auto;hyphens:auto;line-height:1.65!important;margin:0}',
    '@media(max-width:767px){.ct-collage.live .ct-col-zeile{grid-template-columns:minmax(0,1fr);gap:20px;padding:36px 0}.ct-collage.live .ct-col-zeile:first-child{padding-top:24px}.ct .ct-collage.live .ct-col-text h3{font-size:28px!important}.ct .ct-collage.live .ct-col-text p{text-align:left}}',
    '.ct-chips.reiter{display:grid;grid-template-columns:repeat(5,minmax(0,1fr))}.ct-chips.reiter .ct-chip-r{border-radius:8px;text-align:center;padding:8px 6px}.ct-chips.reiter .ct-chip-r.an{background:#ededed;border-color:#ededed;color:var(--ct-text)!important}',
    '@media(max-width:767px){.ct-chips.reiter{display:flex}.ct-chips.reiter .ct-chip-r{padding:7px 14px}}',
    ':root:has(.ct-wie-live) .ct-mix .j-text{max-width:none}:root:has(.ct-wie-live) .ct-mix .j-text p[style*=justify]{text-align:justify!important;-webkit-hyphens:auto;hyphens:auto}',
    ':root:has(.ct-wie-live) .ct-mix .j-text a[style*="#bf5231"],:root:has(.ct-wie-live) .ct-mix .j-text [style*="#bf5231"] a,:root:has(.ct-wie-live) .ct-mix .j-text a:has([style*="#bf5231"]){color:var(--ct-terra)!important;font-weight:600}',
    '@media(max-width:767px){:root:has(.ct-wie-live) .ct-mix .j-text p[style*=justify]{text-align:left!important}}',
    '@media(max-width:767px){.ct .ct-collage.live .ct-col-text p{text-align:left!important}}',
    ':root:has(.ct-wie-live) .ct-mix .j-module:has([data-ct=galerie]) + .j-module hr.ct-hr{margin:52px 0 44px}@media(max-width:767px){:root:has(.ct-wie-live) .ct-mix .j-module:has([data-ct=galerie]) + .j-module hr.ct-hr{margin:36px 0 30px}}',
    ':root:has(.ct-ziele) .ct-mix .j-header h2{margin-top:12px!important}:root:has(.ct-wie-live) .ct-mix .j-header h3{margin:0 0 14px!important}',
    '.ct-eckdaten p{margin:0;line-height:1.65}.ct-eckdaten .ct-label{margin-bottom:12px}',
    'hr.ct-hr{display:block;height:0!important;border:0!important;border-top:1px solid #d6d6cc!important;background:none!important;margin:8px 0}.ct-titelbild{display:block;width:100%;height:auto;border-radius:var(--ct-radius)}',
    '.ct-bw-huelle{position:relative;outline:none}.ct-bw-rahmen{position:relative}.ct-bw-huelle:focus-visible .ct-bw{outline:3px solid var(--ct-terra);outline-offset:3px}',
    '.ct-bw{display:grid;grid-template-columns:repeat(var(--sp,3),minmax(0,1fr));gap:6px;cursor:pointer;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}',
    '.ct-bw figure{margin:0;aspect-ratio:1/1;overflow:hidden;border-radius:6px;background:var(--ct-flaeche,#e3e5de)}',
    '.ct-bw img{width:100%;height:100%;object-fit:cover;display:block}',
    '.ct-bw-fenster{position:relative;overflow:hidden}.ct-bw-rein{position:absolute;inset:0}.ct-bw-gleit{transition:transform .6s cubic-bezier(.25,.8,.3,1)}.ct-bw-hero .ct-bw-rein{height:100%}',
    '.ct-bw-hero .ct-bw{aspect-ratio:1/.585;grid-template-rows:repeat(3,minmax(0,1fr))}.ct-bw-hero .ct-bw figure{aspect-ratio:auto}',
    '.ct-bw-fuss{display:flex;justify-content:center;margin-top:14px}.ct-bw-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}',
    '@media(max-width:699px){.ct-bw-hero .ct-bw{aspect-ratio:1/1}}@media(max-width:767px){.ct-bw{gap:4px}.ct-bw figure{border-radius:4px}}',
    '.ct-vielfalt{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);gap:56px;align-items:center}.ct-vielfalt h2{margin:0 0 20px!important}.ct-vielfalt p{margin:0 0 16px!important}.ct-vf-link{font-weight:500}.ct-vielfalt a,.ct-wer a{color:#6f700e!important;text-decoration:underline}',
    '@media(max-width:899px){.ct-vielfalt{grid-template-columns:minmax(0,1fr);gap:28px}}',
    '.ct-linkkarten.drei{grid-template-columns:repeat(3,minmax(0,1fr))}.ct-linkkarten.drei .ct-linkkarte.bild{min-height:320px}@media(max-width:767px){.ct-linkkarten.drei{grid-template-columns:minmax(0,1fr)}.ct-linkkarten.drei .ct-linkkarte.bild{min-height:210px}}',
    '.ct-wer{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:48px;align-items:center}.ct-wer p{margin:0 0 16px!important}.ct-wer-foto{margin:0}.ct-wer-foto img{width:100%;aspect-ratio:4/3;object-fit:cover;object-position:50% 30%;border-radius:var(--ct-radius);display:block}.ct-wer-foto figcaption{font-size:14px;color:var(--ct-grau);margin-top:6px}',
    '@media(max-width:899px){.ct-wer{grid-template-columns:minmax(0,1fr);gap:24px}}',
    '.ct-knoepfe{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0 0!important}.ct-knoepfe.mitte{justify-content:center;margin-top:18px!important}.ct-vielfalt a.ct-chip-r,.ct-wer a.ct-chip-r,.ct-knoepfe a.ct-chip-r{color:var(--ct-text)!important;text-decoration:none!important}',
    '.ct-mix .j-module:has(.ct-titelbild.start)+.j-header h1:after{content:"";display:block;height:1px;background:var(--ct-linie);margin:18px 0 6px}',
    '.ct-wege{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px}',
    '.ct-weg{display:flex;flex-direction:column;align-items:center;text-align:center;text-decoration:none!important;color:var(--ct-text)!important;background:var(--ct-weiss);border:0;border-radius:10px;box-shadow:0 6px 24px rgba(58,58,51,.08),0 1px 3px rgba(58,58,51,.04)}',
    '.ct-weg:hover .ct-weg-ico,.ct-weg:focus-visible .ct-weg-ico{background:#b4b514}',
    '.ct-weg img{width:100%;aspect-ratio:3/2;object-fit:cover;display:block;border-radius:10px;box-shadow:0 7px 9px -6px rgba(30,30,22,.5),0 2px 4px rgba(30,30,22,.08)}',
    '.ct-weg-ico{width:72px;height:72px;border-radius:50%;background:var(--ct-oliv);color:#fff;display:grid;place-items:center;margin-top:-38px;position:relative;transition:background .25s}.ct-weg-ico svg{height:38px;width:auto;fill:currentColor;stroke:none}',
    '.ct-weg b{font-family:"Londrina Solid",Inter,sans-serif;font-weight:400;font-size:26px;line-height:1.1;margin:12px 0 6px}.ct-weg>span:last-child{font-size:16px;color:var(--ct-grau);line-height:1.45;padding:0 22px 22px}',
    '@media(max-width:767px){.ct-wege{grid-template-columns:minmax(0,1fr);gap:18px}.ct-weg img{aspect-ratio:2/1}}',
    ':root:has(.ct-ende-neu) #content_area .j-text{max-width:none!important}',
    '.ct-reg5{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:14px;margin-top:6px}',
    '.ct-reg5-k{display:flex;flex-direction:column;text-decoration:none!important;color:var(--ct-text)!important}.ct-reg5-k img{width:100%;aspect-ratio:4/5;object-fit:cover;border-radius:var(--ct-radius,10px);display:block;transition:opacity .2s}.ct-reg5-k:hover img{opacity:.88}',
    '.ct-reg5-k b{font-family:"Londrina Solid",Inter,sans-serif;font-weight:400;font-size:22px;line-height:1.1;margin:10px 0 4px}.ct-reg5-k span{font-size:15px;line-height:1.4;color:var(--ct-grau)}',
    '@media(max-width:899px){.ct-reg5{grid-template-columns:repeat(2,minmax(0,1fr));gap:18px 12px}.ct-reg5-k img{aspect-ratio:4/3}}',
    '.ct-mix .j-module:has(.ct-bw-hero){margin-bottom:31px}',
    '.ct-titelbild.start{aspect-ratio:16/7;object-fit:cover;margin-bottom:36px}@media(max-width:767px){.ct-titelbild.start{aspect-ratio:4/3}}',
    '.ct-mix .j-module:has(.ct-einl-voll)+.j-header+.j-htmlCode:has(>[data-ct=chips]){margin-bottom:26px}',
    '.ct-titelbild.breit{aspect-ratio:16/7;object-fit:cover}@media(max-width:767px){.ct-titelbild.breit{aspect-ratio:4/3}}',
    '.ct-team{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px}.ct-mitglied{background:var(--ct-weiss);border:1px solid var(--ct-linie);border-radius:10px;overflow:hidden}.ct-mitglied>img{width:100%;aspect-ratio:4/3;object-fit:cover;display:block}.ct-mitglied>div{padding:18px 22px 22px}',
    '.ct-mitglied h3{font-family:"Londrina Solid",Inter,sans-serif!important;font-weight:400!important;font-size:26px!important;line-height:1.1!important;text-align:left!important;text-transform:none!important;color:var(--ct-text)!important;margin:0 0 4px!important}.ct-mitglied small{display:block;font-size:14px;line-height:1.4;font-weight:500;color:#6f700e;margin-bottom:12px}.ct-mitglied p{font-size:16px;line-height:1.55;margin:0 0 12px!important}.ct-mitglied a,.ct-kontakt-rand a{color:#6f700e!important;text-decoration:underline;font-size:16px}',
    '@media(max-width:959px){.ct-team{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:639px){.ct-team{grid-template-columns:minmax(0,1fr)}}',
    '.ct-kontakt{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(0,1fr);gap:48px;align-items:start}.ct-kontakt-rand h3{font-size:20px!important;font-weight:600!important;text-align:left!important;text-transform:none!important;color:var(--ct-text)!important;margin:24px 0 8px!important}.ct-kontakt-rand p{margin:0 0 10px!important}@media(max-width:899px){.ct-kontakt{grid-template-columns:minmax(0,1fr);gap:32px}}',
    '.ct-form{background:var(--ct-weiss);border:1px solid var(--ct-linie);border-radius:10px;padding:28px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px 20px}.ct-form label{display:block;font-size:15px;font-weight:500;color:var(--ct-text)}.ct-form .voll{grid-column:1/-1}.ct-form label i{font-style:normal;font-weight:400;color:var(--ct-grau)}',
    '.ct-form :is(input,select,textarea){display:block;width:100%;box-sizing:border-box;margin:6px 0 0;padding:11px 12px;border:1px solid #b9bbb0;border-radius:7px;background:#fff;color:var(--ct-text);font:400 16px/1.4 Inter,system-ui,sans-serif;height:auto}.ct-form textarea{min-height:140px;resize:vertical}.ct-form :is(input,select,textarea):focus-visible{outline:2px solid var(--ct-oliv);outline-offset:1px}',
    '.ct-form button{justify-self:start;background:#c05331;color:#fff;border:0;border-radius:7px;padding:13px 24px;font:600 16px/1.2 Inter,system-ui,sans-serif;cursor:pointer}.ct-form button:hover{background:#a84527}.ct-form p{font-size:14px;color:var(--ct-grau);margin:0!important}@media(max-width:639px){.ct-form{grid-template-columns:minmax(0,1fr);padding:20px}}',
    '.ct-ablauf4{list-style:none!important;margin:0!important;padding:0!important;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:24px;counter-reset:s}.ct-ablauf4 li{counter-increment:s;margin:0!important;padding:0!important;list-style:none!important;border-top:2px solid var(--ct-oliv);padding-top:14px!important}.ct-ablauf4 li:before{content:none!important}.ct-ablauf4 b{display:block;font-weight:600;font-size:18px;margin-bottom:6px}.ct-ablauf4 b:before{content:counter(s) " · ";color:#6f700e}.ct-ablauf4 span{font-size:16px;line-height:1.55}@media(max-width:899px){.ct-ablauf4{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:559px){.ct-ablauf4{grid-template-columns:minmax(0,1fr)}}',
    '.com-list-noava{list-style:none!important;margin:0!important;padding:0!important;display:grid;gap:16px}.com-list-noava .commentstd{list-style:none!important;background:var(--ct-weiss);border:1px solid var(--ct-linie);border-radius:10px;padding:22px 26px!important;margin:0!important}.com-list-noava .commentstd:before{content:none!important}.com-list-noava .commentstd{position:relative}.com-list-noava .number{position:absolute;right:26px;top:20px;font-weight:500;font-size:20px;line-height:1.3;color:#6b6b60}.com-list-noava .com-meta{padding-right:56px}.ct-gb-anzahl{font-size:16px;color:var(--ct-grau);margin:0 0 16px!important}.com-list-noava .com-meta{margin:0 0 10px!important}.com-list-noava .com-meta strong{font-weight:600;font-size:18px}.com-list-noava .com-meta span{font-size:14px;color:var(--ct-grau);margin-left:6px}.com-list-noava .com-meta em{font-style:normal}.com-list-noava .commententry{margin:0!important}',
    '.com-list-noava .kurz .commententry{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:5;overflow:hidden}.ct-gb-mehr{background:none;border:0;padding:8px 0 0;margin:0;font:500 16px/1.4 Inter,system-ui,sans-serif;color:#6f700e;text-decoration:underline;cursor:pointer}.ct-gb-alle{display:block;margin:22px auto 0;background:var(--ct-weiss);border:1px solid var(--ct-linie);border-radius:7px;padding:9px 18px;font:400 15px/1.4 Inter,system-ui,sans-serif;color:var(--ct-text);cursor:pointer}.ct-gb-alle:hover{border-color:var(--ct-oliv)}.ct-gb-stand{text-align:center;font-size:14px;color:var(--ct-grau);margin:18px 0 0!important}',
    '#content_area .j-module:has(.ct-ende-neu):not(:has([data-ct=abschluss])){padding-bottom:64px!important}@media(max-width:767px){#content_area .j-module:has(.ct-ende-neu):not(:has([data-ct=abschluss])){padding-bottom:40px!important}}',
    ':root:has(.ct-fliess) .ct-mix .j-header h2{font-size:30px!important;margin:26px 0 10px!important}@media(max-width:767px){:root:has(.ct-fliess) .ct-mix .j-header h2{font-size:26px!important;margin:20px 0 8px!important}}',
    '.ct-partner{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,1fr);gap:48px;align-items:center}.ct-partner svg{display:block;width:100%;height:auto;max-width:520px;margin:0 auto}.ct-partner svg path{fill:#e3e5de;stroke:#fff;stroke-width:1.4;stroke-linejoin:round}.ct-partner svg text{font:500 13px Inter,system-ui,sans-serif;fill:var(--ct-text)}',
    '.ct-pt-de{fill:var(--ct-oliv);background:var(--ct-oliv)}.ct-pt-opt{fill:#c9cb5a;background:#c9cb5a}.ct-pt-es{fill:#8e8e85;background:#8e8e85}.ct-partner circle{stroke:#fff;stroke-width:1.6}',
    '.ct-pt-gr+.ct-pt-gr{margin-top:24px}.ct-pt-gr h3{display:flex;align-items:center;gap:10px;font-family:Inter,system-ui,sans-serif!important;font-size:18px!important;font-weight:600!important;line-height:1.3!important;text-align:left!important;text-transform:none!important;color:var(--ct-text)!important;margin:0 0 8px!important}.ct-pt-gr h3 i{width:13px;height:13px;border-radius:50%;flex:none}',
    '.ct-pt-gr dl{margin:0;display:grid;gap:4px}.ct-pt-gr dl div{display:flex;justify-content:space-between;gap:16px;border-bottom:1px solid var(--ct-linie);padding:5px 0;font-size:16px;line-height:1.4}.ct-pt-gr dt{font-weight:400}.ct-pt-gr dd{margin:0;text-align:right;color:var(--ct-grau);font-size:15px}',
    '@media(max-width:899px){.ct-partner{grid-template-columns:minmax(0,1fr);gap:24px}}',
    '#content_area .j-module:has(.ct-ende-neu) ~ *{display:none!important}'
  ].join('\n');

  function injectCSS() {
    if (document.getElementById('ct-css')) return;
    var s = document.createElement('style'); s.id = 'ct-css'; s.textContent = CSS;
    (document.head || document.documentElement).appendChild(s);
    var fl = document.createElement('link'); fl.rel = 'stylesheet'; fl.id = 'ct-fonts';
    fl.href = 'https://fonts.jimstatic.com/css2?family=Inter:wght@400;500;600;700&display=swap';
    (document.head || document.documentElement).appendChild(fl);
    var ft = document.createElement('link'); ft.rel = 'stylesheet'; ft.id = 'ct-fonts-titel';
    ft.href = 'https://fonts.jimstatic.com/css2?family=Londrina+Solid&display=swap';
    (document.head || document.documentElement).appendChild(ft);
  }

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function img(u, w) { if (!u) return ''; return String(u).replace('/transf/none/', '/transf/dimension=' + (w || 800) + 'x10000:format=jpg/'); }
  function eur(n) { n = Number(n); if (!n) return ''; return n.toLocaleString('de-DE') + ' €'; }
  function liste(s) { return String(s || '').split('|').map(function (x) { return x.trim(); }).filter(Boolean); }
  var ICONS = {
    uhr: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    pin: '<path d="M12 21s-7-6.2-7-11a7 7 0 1 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    kalender: '<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    preis: '<path d="M17 6.5A6.5 6.5 0 1 0 17 17.5M4 10.5h9M4 13.5h9"/>',
    fokus: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
    fitness: '<path d="M3 12h4l2-5 4 10 2-5h6"/>',
    sprache: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9.5h8M8 12.5h5"/>',
    gruppe: '<circle cx="9" cy="8" r="3"/><path d="M3.5 19c.6-3 2.8-5 5.5-5s4.9 2 5.5 5"/><circle cx="17" cy="9" r="2.3"/><path d="M15.5 14.2c2.4.2 4.2 2 4.7 4.8"/>',
    privat: '<path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',
    partner: '<circle cx="8" cy="8" r="3"/><circle cx="16" cy="8" r="3"/><path d="M2.5 19c.5-3 2.6-5 5.5-5 1.6 0 3 .6 4 1.7 1-1.1 2.4-1.7 4-1.7 2.9 0 5 2 5.5 5"/>',
    telefon: '<rect x="7" y="2.5" width="10" height="19" rx="2"/><path d="M11 18.5h2"/>',
    voucher: '<path d="M4 7h16v3a2 2 0 0 0 0 4v3H4v-3a2 2 0 0 0 0-4z"/><path d="M14 7v10" stroke-dasharray="2 2"/>',
    haus: '<path d="M4 11l8-7 8 7v9H4z"/><path d="M10 20v-5h4v5"/>',
    auto: '<path d="M3.5 16.5v-4l2.2-5h12.6l2.2 5v4z"/><path d="M3.5 12.5h17"/><circle cx="7.5" cy="16.5" r="1.8"/><circle cx="16.5" cy="16.5" r="1.8"/>',
    links: '<path d="M15 5l-7 7 7 7"/>', rechts: '<path d="M9 5l7 7-7 7"/>', zu: '<path d="M6 6l12 12M18 6L6 18"/>',
    lupe: '<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5M11 8v6M8 11h6"/>',
    tasse: '<path d="M5 9h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5z"/><path d="M16 10h1.5a2.5 2.5 0 0 1 0 5H16"/><path d="M8 3.5c0 1.5 1.5 1.5 1.5 3M11.5 3.5c0 1.5 1.5 1.5 1.5 3"/>',
    wlan: '<path d="M3 9.5a13 13 0 0 1 18 0M6 13a8.5 8.5 0 0 1 12 0M9 16.5a4 4 0 0 1 6 0"/><circle cx="12" cy="19.5" r=".8"/>',
    balkon: '<path d="M7 3.5h10v9H7zM12 3.5v9"/><path d="M3.5 12.5h17M3.5 20.5h17M5 12.5v8M19 12.5v8M9.5 12.5v8M14.5 12.5v8"/>',
    garten: '<path d="M5 19c0-8 5-13 14-14 0 9-5 14-13 14z"/><path d="M5 19l8-8"/>',
    restaurant: '<path d="M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10"/><path d="M17 21V3c-2 1-3 4-3 8h3"/>',
    pool: '<path d="M3 17c1.5 1 3 1 4.5 0s3-1 4.5 0 3 1 4.5 0 3-1 4.5 0M3 20.5c1.5 1 3 1 4.5 0s3-1 4.5 0 3 1 4.5 0 3-1 4.5 0"/><path d="M8 14V5a2 2 0 0 1 4 0M14 14V5a2 2 0 0 1 4 0M8 8h6M8 11.5h6"/>',
    klima: '<path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9"/><path d="M9.5 4.5L12 6.5l2.5-2M9.5 19.5L12 17.5l2.5 2"/>',
    parken: '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M10 16.5V8h3a2.5 2.5 0 0 1 0 5h-3"/>',
    sonne: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6L7 7M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4"/>',
    bar: '<path d="M5 4h14l-7 8z"/><path d="M12 12v8M8 20h8"/>',
    spa: '<path d="M12 20c-4 0-7-3-7-7 3 0 5.5 1.5 7 4 1.5-2.5 4-4 7-4 0 4-3 7-7 7z"/><path d="M12 17c-1.5-2-2-4-2-6 0-2.5 1-4.5 2-6 1 1.5 2 3.5 2 6 0 2-.5 4-2 6z"/>',
    bett: '<path d="M3 18V7M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5"/><circle cx="7" cy="11" r="1.8"/>',
    stern: '<path d="M12 3.5l2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.8l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/>',
    extern: '<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    tv: '<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M8 21h8M12 17v4"/>',
    safe: '<rect x="4" y="4" width="16" height="16" rx="2"/><circle cx="12" cy="12" r="3.5"/><path d="M12 8.5v1.2M15.5 12h-1.2M7 20v1.5M17 20v1.5"/>',
    kuehlschrank: '<rect x="6" y="3" width="12" height="18" rx="2"/><path d="M6 10h12M9 6v2M9 13v3"/>',
    schreibtisch: '<path d="M3 9h18M5 9v11M19 9v11M13 9v6h6"/>',
    strand: '<path d="M3 20c3-1.5 6-1.5 9 0s6 1.5 9 0"/><path d="M12 17L8 5"/><path d="M3.5 7.5C6 3.5 12 2.5 14.5 6.5z"/>',
    kajak: '<path d="M3 15c4 2.5 14 2.5 18 0-4-2.5-14-2.5-18 0z"/><path d="M5 6l14 14M4 5l2 2M18 19l2 2"/>',
    tennis: '<circle cx="12" cy="12" r="8.5"/><path d="M5 6.5c3 2.5 3 8.5 0 11M19 6.5c-3 2.5-3 8.5 0 11"/>',
    fahrrad: '<circle cx="6" cy="16" r="3.5"/><circle cx="18" cy="16" r="3.5"/><path d="M6 16l4-7h6l2 7M10 9l3 7h-7M9 6h3"/>',
    tauchen: '<path d="M4 8h16v5a2 2 0 0 1-2 2h-3l-3-2-3 2H6a2 2 0 0 1-2-2z"/><path d="M20 10v-6"/>',
    haken: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    karte: '<path d="M3.5 6.5l5-2 7 2.5 5-2v13l-5 2-7-2.5-5 2z"/><path d="M8.5 4.5v13M15.5 7v13"/>',
    berg: '<path d="M2.5 19.5l6.5-11 4 6.5 2.5-3.5 6 8z"/><path d="M7.3 11.4l1.7 1.6 1.6-1.4"/>',
    welle: '<path d="M2.5 9c2-1.6 3.8-1.6 5.6 0s3.8 1.6 5.7 0 3.8-1.6 5.7 0M2.5 14c2-1.6 3.8-1.6 5.6 0s3.8 1.6 5.7 0 3.8-1.6 5.7 0M2.5 19c2-1.6 3.8-1.6 5.6 0s3.8 1.6 5.7 0 3.8-1.6 5.7 0"/>',
    stadt: '<path d="M3.5 20.5h17M5 20.5V9l5-3v14.5M10 20.5V4h6v16.5M16 10h3.5v10.5"/><path d="M12.5 7.5h1M12.5 10.5h1M12.5 13.5h1M7 11.5h1M7 14.5h1"/>',
    saeule: '<path d="M3.5 8.5L12 4l8.5 4.5zM4.5 20.5h15M5.5 18h13M6.5 10.5V18M10 10.5V18M14 10.5V18M17.5 10.5V18"/>',
    kreuz: '<rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M12 8v8M8 12h8"/>',
    pass: '<rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="12" cy="10" r="3"/><path d="M9 16h6"/>',
    thermo: '<path d="M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0z"/><path d="M12 9v7.5"/>'
  };
  function ico(n) { return '<svg class="ct-ico" viewBox="0 0 24 24" aria-hidden="true">' + (ICONS[n] || '') + '</svg>'; }

  function parseCSV(t) {
    var rows = [], row = [], f = '', q = false;
    for (var i = 0; i < t.length; i++) {
      var c = t[i];
      if (q) { if (c === '"') { if (t[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; }
      else if (c === '"') q = true;
      else if (c === ',') { row.push(f); f = ''; }
      else if (c === '\n') { row.push(f); rows.push(row); row = []; f = ''; }
      else if (c !== '\r') f += c;
    }
    if (f !== '' || row.length) { row.push(f); rows.push(row); }
    var head = rows.shift() || [];
    return rows.filter(function (r) { return r.some(function (x) { return x !== ''; }); }).map(function (r) {
      var o = {}; head.forEach(function (h, j) { o[h.trim()] = (r[j] || '').trim(); }); return o;
    });
  }

  var KEY = 'ct-daten-v2';
  function ladeCache() { try { var c = JSON.parse(localStorage.getItem(KEY) || 'null'); return c && c.d ? c : null; } catch (e) { return null; } }
  function speichere(d) { try { localStorage.setItem(KEY, JSON.stringify({ t: Date.now(), d: d })); } catch (e) {} }
  function holeBlatt(n, versuch) {
    return fetch(CFG.sheet + '&gid=' + CFG.gids[n], { cache: 'no-store' })
      .then(function (r) { if (!r.ok) throw new Error(n + ' ' + r.status); return r.text(); })
      .catch(function (e) {
        if (versuch >= 3) throw e;
        return new Promise(function (ok) { setTimeout(ok, versuch === 1 ? 1200 : 3000); }).then(function () { return holeBlatt(n, versuch + 1); });
      });
  }
  function holeAlles() {
    var namen = Object.keys(CFG.gids);
    return Promise.all(namen.map(function (n) {
      return holeBlatt(n, 1).then(parseCSV);
    })).then(function (arr) { var d = {}; namen.forEach(function (n, i) { d[n] = arr[i]; }); return d; });
  }
  function bereite(d) {
    var D = d; D.P = {}; (D.produkte || []).forEach(function (p) { D.P[p.id] = p; });
    (D.preise || []).forEach(function (x) { var p = D.P[x.produkt_id], e = +x.preis_eur; if (p && e && (!p._min || e < p._min)) p._min = e; });
    (D.produkte || []).forEach(function (p) { if (p._min) p.preis_ab = String(p._min); });
    D.U = {}; (D.unterkuenfte || []).forEach(function (u) { D.U[u.id] = u; });
    D.T = {}; (D.texte || []).forEach(function (t) { D.T[t.schluessel] = t; });
    D.K = {}; (D.kurs || []).forEach(function (k) { D.K[k.Wert] = k.Inhalt; });
    D.R = {}; (D.regionen || []).forEach(function (r) { D.R[r.id] = r; });
    return D;
  }
  function txt(D, k, feld) { var t = D.T[k]; return t ? t[feld || 'text'] : ''; }

  var LB = null, LBL = [], LBI = 0;
  function lightbox(liste_, i) {
    if (!LB) {
      LB = document.createElement('div'); LB.className = 'ct-lb ct'; LB.setAttribute('role', 'dialog'); LB.setAttribute('aria-modal', 'true');
      LB.innerHTML = '<button class="zu" aria-label="Schließen">' + ico('zu') + '</button><button class="zur" aria-label="Vorheriges Bild">' + ico('links') + '</button><button class="vor" aria-label="Nächstes Bild">' + ico('rechts') + '</button><figure style="margin:0;display:flex;flex-direction:column;align-items:center"><img alt=""><figcaption></figcaption></figure>';
      document.body.appendChild(LB);
      LB.querySelector('.zu').onclick = zu; LB.querySelector('.vor').onclick = function () { zeig(LBI + 1); }; LB.querySelector('.zur').onclick = function () { zeig(LBI - 1); };
      LB.addEventListener('click', function (e) { if (e.target === LB) zu(); });
      document.addEventListener('keydown', function (e) { if (!LB.classList.contains('offen')) return; if (e.key === 'Escape') zu(); if (e.key === 'ArrowRight') zeig(LBI + 1); if (e.key === 'ArrowLeft') zeig(LBI - 1); });
    }
    LBL = liste_; zeig(i || 0); LB.classList.add('offen'); document.documentElement.style.overflow = 'hidden'; LB.querySelector('.zu').focus();
    function zu() { LB.classList.remove('offen'); document.documentElement.style.overflow = ''; }
  }
  function zeig(i) {
    LBI = (i + LBL.length) % LBL.length; var b = LBL[LBI];
    LB.querySelector('img').src = img(b.src, 1600); LB.querySelector('img').alt = b.cap || '';
    LB.querySelector('figcaption').textContent = b.cap || '';
    var mehr = LBL.length > 1; LB.querySelector('.vor').style.display = mehr ? '' : 'none'; LB.querySelector('.zur').style.display = mehr ? '' : 'none';
  }

  var C = {};

  C.breadcrumb = function (el) {
    var bc = document.querySelector('.j-nav-variant-breadcrumb, .jtpl-breadcrumb, nav.j-nav-breadcrumb');
    if (!bc) return;
    el.classList.add('ct-bc'); el.innerHTML = '';
    var klon = bc.cloneNode(true); klon.style.cssText = 'display:block!important';
    el.appendChild(klon); bc.style.display = 'none';
    var items = [].slice.call(klon.querySelectorAll('a')).map(function (a, i) { return { '@type': 'ListItem', position: i + 1, name: a.textContent.trim(), item: a.href }; });
    if (items.length) { var s = document.createElement('script'); s.type = 'application/ld+json'; s.textContent = JSON.stringify({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items }); el.appendChild(s); }
  };

  function vonGalerie(el) {
    if (el.dataset.galerie === 'aus') { var mo = el.closest('.j-module, .cc-m-all'), gg = mo && mo.previousElementSibling; if (gg && gg.classList.contains('j-gallery') && !istEditor()) gg.style.display = 'none'; return true; }
    if (el.dataset.quelle !== 'galerie' && el.dataset.quelle !== 'oben') return true;
    var mod = el.closest('.j-module, .cc-m-all'), g = el.dataset.quelle === 'oben' ? document.querySelector('.j-gallery') : mod && mod.previousElementSibling;
    if (istEditor()) { el.innerHTML = '<div class="ct-akk-hinweis">Bilder kommen aus der Galerie ' + (el.dataset.quelle === 'oben' ? 'oben auf der Seite' : 'direkt darüber') + ' (Reihenfolge, Alt-Text und Bildtitel dort pflegen).</div>'; return false; }
    if (!g || !g.classList.contains('j-gallery')) return true;
    var alt = liste(el.dataset.alt), b = [], a = [];
    [].forEach.call(g.querySelectorAll('a[data-href]'), function (x, i) {
      var im = x.querySelector('img');
      b.push(x.getAttribute('data-href'));
      a.push((im && im.getAttribute('alt')) || x.getAttribute('data-title') || (im && im.getAttribute('data-subtitle')) || alt[i] || '');
    });
    if (!b.length) return true;
    var ab = +el.dataset.ab || 0; if (ab && b.length > ab) { b = b.slice(ab); a = a.slice(ab); }
    el.dataset.bilder = b.join('|'); el.dataset.alt = a.join('|');
    g.style.display = 'none';
    return true;
  }

  C.bildraster = function (el) {
    if (!vonGalerie(el)) return;
    if (el.dataset.anordnung === 'aus') { el.innerHTML = ''; el.style.display = 'none'; return; }
    var b = liste(el.dataset.bilder), a = liste(el.dataset.alt);
    if (!b.length) return;
    var L = b.map(function (s, i) { return { src: s, cap: a[i] || '' }; });
    if (el.dataset.anordnung === 'vier' && b.length >= 4) {
      el.innerHTML = '<div class="ct-raster4">' + b.slice(0, 4).map(function (s, i) { return '<img src="' + esc(img(s, 1000)) + '" alt="' + esc(a[i] || '') + '" data-i="' + i + '"' + (i > 1 ? ' loading="lazy"' : '') + '>'; }).join('') + '</div>';
      el.querySelector('.ct-raster4').addEventListener('click', function (e) { var t = e.target.closest('img'); if (t) lightbox(L, +t.dataset.i); });
      return;
    }
    el.innerHTML = '<div class="ct-raster' + (b.length === 1 ? ' eins' : '') + '">' + b.slice(0, 3).map(function (s, i) { return '<img src="' + esc(img(s, i ? 700 : 1200)) + '" alt="' + esc(a[i] || '') + '" data-i="' + i + '"' + (i ? ' loading="lazy"' : '') + '>'; }).join('') + '</div><div class="ct-raster-dots">' + b.slice(0, 3).map(function (_, i) { return '<i' + (i ? '' : ' class="on"') + '></i>'; }).join('') + '</div>';
    var r = el.querySelector('.ct-raster');
    r.addEventListener('click', function (e) { var t = e.target.closest('img'); if (t) lightbox(L, +t.dataset.i); });
    r.addEventListener('scroll', function () { var i = Math.round(r.scrollLeft / r.clientWidth); [].forEach.call(el.querySelectorAll('.ct-raster-dots i'), function (d, j) { d.classList.toggle('on', i === j); }); }, { passive: true });
  };

  C.titel = function (el, D) {
    var p = D.P[el.dataset.id]; if (!p) return;
    var h1 = el.querySelector('h1');
    var titel = h1 ? h1.outerHTML : '<h1>' + esc(p.titel) + '</h1>';
    el.innerHTML = '<div class="ct-titel"><span class="ct-label">' + esc(el.dataset.label || 'Reisebaustein') + '</span>' + titel + '<div class="ct-unter">' + esc(p.kicker) + '</div></div>';
  };

  C.eckdaten = function (el, D) {
    var p = D.P[el.dataset.id]; if (!p) return;
    var r = D.R[p.region];
    el.innerHTML = (el.hasAttribute('data-unter') && p.kicker ? '<div class="ct-titel"><div class="ct-unter">' + esc(p.kicker) + '</div></div>' : '') + '<div class="ct-eckdaten">' +
      '<span class="ct-chip">' + ico('uhr') + esc(p.dauer) + '</span>' +
      (r ? '<span class="ct-chip">' + ico('pin') + esc(r.name) + '</span>' : p.typ === 'TT' ? '<span class="ct-chip">' + ico('pin') + 'ab/bis Pereira</span>' : '') +
      '<span class="ct-chip">' + ico('kalender') + esc(p.reisezeit) + '</span>' +
      (p.preis_ab ? '<span class="ct-chip preis">ab ' + eur(p.preis_ab) + ' p. P.</span>' : '<span class="ct-chip">Preis auf Anfrage</span>') + '</div>';
  };

  C.highlights = function (el, D) {
    var p = D.P[el.dataset.id]; if (!p) return; var h = liste(p.highlights); if (!h.length) return;
    el.innerHTML = '<ul class="ct-highlights">' + h.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>';
  };

  function person(D) {
    var f = txt(D, 'ansprechpartner-foto'), n = txt(D, 'ansprechpartner-name', 'titel') || 'André';
    return (f ? '<img src="' + esc(img(f, 200)) + '" alt="' + esc(n) + '">' : '<span class="ct-avatar">' + esc(n.charAt(0)) + '</span>');
  }

  C.preisbox = function (el, D) {
    var id = el.dataset.id, p = D.P[id]; if (!p) return;
    kopfMerken(); window.addEventListener('resize', kopfMerken);
    var st = (D.preise || []).filter(function (x) { return x.produkt_id === id && x.preis_eur; }).sort(function (a, b) { return a.reihenfolge - b.reihenfolge; });
    var name = txt(D, 'ansprechpartner-name', 'titel') || 'André';
    var hin = (txt(D, 'preis-hinweis') || '').replace('{stand}', D.K.stand || '');
    if (el.dataset.saison === 'neben') hin = hin.replace('pro Person,', 'pro Person für die Nebensaison,');
    el.innerHTML = '<div class="ct-preisbox" style="top:' + CFG.stickyTop + 'px">' +
      (st.length ? '<div class="ct-ab">Preis pro Person ab</div><div class="ct-gross">' + eur(p.preis_ab) + '</div>' +
        '<ul class="ct-staffel">' + st.map(function (s) { return '<li><span>' + esc(s.bezeichnung) + '</span><b>' + eur(s.preis_eur) + '</b></li>'; }).join('') + '</ul>'
        : '<div class="ct-gross" style="font-size:22px">Preis auf Anfrage</div><div style="height:14px"></div>') +
      '<a class="ct-btn ct-btn-p" href="' + esc(txt(D, 'anfrage-url') + '?reise=' + encodeURIComponent(p.titel)) + '">' + esc(el.dataset.button || 'Reisebaustein anfragen') + '</a>' +
      '<div class="ct-person">' + person(D) + '<div><b>' + esc(name) + ', ' + esc(txt(D, 'ansprechpartner-name')) + '</b>' + esc(txt(D, 'antwortzeit')) + '</div></div>' +
      (st.length ? '<div class="ct-fuss">' + esc(hin) + '</div>' : '') + '</div>';
    C._leistePreis = p.preis_ab ? 'ab ' + eur(p.preis_ab) + ' p. P.' : 'Preis auf Anfrage';
    C._leisteTitel = p.titel; C._leisteUrl = el.querySelector('.ct-btn').href;
  };

  C.steckbrief = function (el, D) {
    var p = D.P[el.dataset.id]; if (!p) return; var r = D.R[p.region];
    var rg = liste(el.dataset.regionen || '');
    var k = [rg.length ? ['pin', rg.length > 1 ? 'Reiseregionen' : 'Region', rg.join(', ')] : ['pin', 'Region', r ? r.name : ''], ['kalender', 'Reisezeit', p.reisezeit], ['fokus', 'Schwerpunkt', (p.fokus || '').replace(/\s*\|\s*/g, ', ')], ['fitness', 'Fitness', p.fitness], ['sprache', 'Betreuung vor Ort', p.betreuung_vor_ort], ['gruppe', 'Gruppe', p.gruppe === 'privat' ? 'Privat, nur Ihr' : p.gruppe]];
    if (p.typ === 'TT') k = [['pin', 'Start & Ende', p.start || 'Pereira'], k[1], k[2], k[3], ['sprache', 'Führung', p.betreuung_vor_ort], ['auto', 'Transfer', p.transfer]];
    el.innerHTML = '<div class="ct-kacheln" style="--n:3">' + k.filter(function (x) { return x[2]; }).map(function (x) { return '<div class="ct-kachel">' + ico(x[0]) + '<small>' + x[1] + '</small><strong>' + esc(x[2]).replace(/\//g, '/​') + '</strong></div>'; }).join('') + '</div>';
  };

  C.ablauf = function (el, D) {
    var id = el.dataset.id;
    var s = (D.ablauf || []).filter(function (x) { return x.produkt_id === id; }).sort(function (a, b) { return a.reihenfolge - b.reihenfolge; });
    if (!s.length) return;
    el.innerHTML = '<ol class="ct-ablauf">' + s.map(function (x) {
      return '<li' + (x.zeit ? '' : ' class="ohne-zeit"') + '><div class="ct-ab-zeit">' + esc(x.zeit) + '</div><div class="ct-ab-inhalt"><strong>' + esc(x.titel) + '</strong>' + (x.text ? '<p>' + esc(x.text) + '</p>' : '') + '</div></li>';
    }).join('') + '</ol>';
  };

  C.vertrauen = function (el, D) {
    var pre = el.dataset.satz ? el.dataset.satz + '-' : '';
    var v = [1, 2, 3, 4].map(function (i) { return D.T[pre + 'versprechen-' + i]; }).filter(Boolean);
    el.innerHTML = '<div class="ct-kacheln" style="--n:4">' + v.map(function (x) { return '<div class="ct-kachel">' + ico(x.icon) + '<strong style="grid-column:2">' + esc(x.titel) + '</strong><p>' + esc(x.text) + '</p></div>'; }).join('') + '</div>';
  };

  C.betreuung = function (el, D) {
    var p = D.P[el.dataset.id];
    var v = [1, 2, 3, 4].map(function (i) { return D.T['betreuung-' + i]; }).filter(Boolean);
    if (el.dataset.ohne) v = v.filter(function (x, i) { return el.dataset.ohne.indexOf(String(i + 1)) < 0; });
    el.innerHTML = (p && p.betreuung_vor_ort ? '<p style="margin-bottom:20px">' + (p.typ === 'RR' ? 'Auf dieser Rundreise begleiten Euch in jeder Region unsere Partner vor Ort.' : 'Bei diesem Baustein empfangen Euch unsere Partner vor Ort.') + ' Betreuung: <b>' + esc(p.betreuung_vor_ort) + '</b>. Vorher und unterwegs erreicht Ihr uns jederzeit auf Deutsch.</p>' : '') +
      '<div class="ct-kacheln" style="--n:' + v.length + '">' + v.map(function (x) { return '<div class="ct-kachel hell">' + ico(x.icon) + '<strong style="grid-column:2">' + esc(x.titel) + '</strong><p>' + esc(x.text) + '</p></div>'; }).join('') + '</div>';
  };

  function figStil(el, i) { if (el && el.dataset.format === 'quer') return ' style="aspect-ratio:3/2;object-fit:cover"'; return el && el.dataset.format === 'wechsel' ? ' style="aspect-ratio:' + (i % 2 ? '1/1' : '3/4') + ';object-fit:cover"' : ''; }
  function reiheMobil(b, a, el, max) {
    var n = Math.min(b.length, max || 6), h = Math.ceil(n / 2), l = [], r = [];
    var f = function (i) { return '<figure data-i="' + i + '"><img src="' + esc(img(b[i], 600)) + '" alt="' + esc(a[i] || '') + '" loading="lazy"' + figStil(el, i) + '></figure>'; };
    for (var i = 0; i < h; i++) l.push(f(i));
    for (var j = n - 1; j >= h; j--) r.push(f(j));
    return '<div class="ct-reihe-m"><div>' + l.join('') + '</div><div>' + r.join('') + '</div></div>';
  }
  function mosaik(el, b, a) {
    var q = liste(el.dataset.mass).map(function (m) { var p = m.split(':'); return (+p[0] / +p[1]) || 1.5; });
    var L = b.map(function (s, i) { return { src: s.replace(/\/transf\/[^/]+\//, '/transf/none/'), cap: a[i] || '' }; });
    var breite = 0;
    function lege() {
      var W = el.clientWidth; if (!W || W === breite) return; breite = W;
      var H = W < 600 ? 130 : 230, gap = W < 600 ? 10 : 16, html = '', reihen = [], reihe = [], sum = 0, tot = 0;
      var fig = function (i, stil) { return '<figure data-i="' + i + '" style="' + stil + '"><img src="' + esc(b[i]) + '" alt="' + esc(a[i] || '') + '" loading="lazy"></figure>'; };
      for (var i = 0; i < b.length; i++) tot += q[i] || 1.5;
      var n = Math.max(1, Math.round(tot * H / W)), ziel = tot / n;
      for (i = 0; i < b.length; i++) {
        var qi = q[i] || 1.5;
        if (reihe.length && reihen.length < n - 1 && sum + qi / 2 > ziel) { reihen.push(reihe); reihe = []; sum = 0; }
        reihe.push(i); sum += qi;
      }
      if (reihe.length) reihen.push(reihe);
      reihen.forEach(function (r) {
        var s = r.reduce(function (x, j) { return x + (q[j] || 1.5); }, 0), h = (W - gap * (r.length - 1)) / s;
        html += '<div class="ct-mos-r" style="height:' + h.toFixed(1) + 'px">' + r.map(function (j) { return fig(j, 'flex:' + (q[j] || 1.5) + ' 1 0'); }).join('') + '</div>';
      });
      el.innerHTML = '<div class="ct-mosaik" style="--gap:' + gap + 'px">' + html + '</div>';
    }
    lege(); window.addEventListener('resize', function () { clearTimeout(el._mt); el._mt = setTimeout(lege, 150); });
    el.addEventListener('click', function (e) { var f = e.target.closest('figure'); if (f) lightbox(L, +f.dataset.i); });
  }
  C.galerie = function (el) {
    if (!vonGalerie(el)) return;
    var b = liste(el.dataset.bilder), a = liste(el.dataset.alt);
    if (el.dataset.anordnung === 'mosaik') { mosaik(el, b, a); return; }
    var L = b.map(function (s, i) { return { src: s, cap: a[i] || '' }; });
    var max = +el.dataset.zeigen || 6;
    el.innerHTML = '<div class="' + (el.dataset.anordnung === 'reihe' ? 'ct-reihe' + (el.dataset.spalten === '3' ? ' drei' : '') : 'ct-galerie') + '">' + b.slice(0, max).map(function (s, i) { return '<figure data-i="' + i + '"><img src="' + esc(img(s, 600)) + '" alt="' + esc(a[i] || '') + '" loading="lazy"' + figStil(el, i) + '></figure>'; }).join('') + '</div>' + (b.length > max ? '<button type="button" class="ct-btn ct-btn-s ct-alle" style="margin-top:8px">Alle ' + b.length + ' Fotos ansehen</button>' : '') + (el.dataset.anordnung === 'reihe' ? reiheMobil(b, a, el, max) : '');
    el.addEventListener('click', function (e) { var f = e.target.closest('figure'); if (f) lightbox(L, +f.dataset.i); });
    var al = el.querySelector('.ct-alle'); if (al) al.onclick = function () { lightbox(L, 0); };
  };

  function stil2() { return !/stil=1/.test(location.search); }
  function tagInfo(t, D) {
    var z = [], u = D.U[t.unterkunft_id], o = liste(t.unterkunft_option).map(function (x) { return D.U[x]; }).filter(Boolean);
    var lk = function (x) { var n = esc(x.name) + (x.kategorie ? ' ' + esc(x.kategorie) : ''); return x.url ? '<a href="' + esc(x.url) + '">' + n + '</a>' : n; };
    if (u) z.push(['Unterkunft', lk(u) + (o.length ? ' · Option: ' + o.map(lk).join(', ') : '')]);
    if (t.guide) z.push(['Guide/Begleitung', esc(t.guide)]);
    if (t.transfer) z.push(['Transfer', esc(t.transfer)]);
    if (t.start) z.push(['Start', esc(t.start)]);
    if (t.dauer) z.push(['Dauer', esc(t.dauer)]);
    return z.length ? '<dl class="ct-taginfo">' + z.map(function (x) { return '<div><dt>' + x[0] + ':</dt> <dd>' + x[1] + '</dd></div>'; }).join('') + '</dl>' : '';
  }
  function mehrteil(t, th, D) {
    var bilder = !th ? '' : stil2() ? th : '<div class="ct-thumbs">' + th + '</div>';
    if (stil2()) return tagInfo(t, D) + bilder;
    return bilder + (t.start || t.dauer ? '<div class="ct-zeit">' + ico('uhr') + '<span>' + (t.start ? 'Start: ' + esc(t.start) : '') + (t.start && t.dauer ? ' · ' : '') + (t.dauer ? 'Dauer: ' + esc(t.dauer) : '') + '</span></div>' : '');
  }
  function tagFotos(b, c, start) {
    return '<div class="ct-tf"><div class="ct-tf-spur">' + b.map(function (s, j) { return '<button type="button" data-b="' + (start + j) + '" aria-label="Foto vergrößern: ' + esc(c[j] || '') + '"><img src="' + esc(img(s, 800)) + '" alt="' + esc(c[j] || '') + '" loading="lazy">' + (c[j] ? '<span class="ct-tf-txt">' + esc(c[j]) + '</span>' : '') + '</button>'; }).join('') + '</div>' +
      (b.length > 1 ? '<span class="ct-tf-zahl">1/' + b.length + '</span><button type="button" class="ct-tf-pf" data-r="-1" aria-label="Vorheriges Foto" disabled>' + ico('links') + '</button><button type="button" class="ct-tf-pf" data-r="1" aria-label="Nächstes Foto">' + ico('rechts') + '</button>' : '') + '</div>';
  }
  function tagFotosStart(el) {
    [].forEach.call(el.querySelectorAll('.ct-tf'), function (x) {
      var s = x.querySelector('.ct-tf-spur'), n = s.children.length, z = x.querySelector('.ct-tf-zahl'), p = x.querySelectorAll('.ct-tf-pf'); if (n < 2) return;
      s.addEventListener('scroll', function () { var i = Math.round(s.scrollLeft / (s.clientWidth || 1)); z.textContent = (i + 1) + '/' + n; p[0].disabled = i < 1; p[1].disabled = i > n - 2; }, { passive: true });
      x.addEventListener('click', function (e) { var k = e.target.closest('.ct-tf-pf'); if (k) s.scrollTo({ left: (Math.round(s.scrollLeft / s.clientWidth) + (+k.dataset.r)) * s.clientWidth, behavior: 'smooth' }); });
    });
  }
  C.reiseverlauf = function (el, D) {
    var id = el.dataset.id, p = D.P[id]; if (!p) return;
    var tage = (D.tage || []).filter(function (t) { return t.produkt_id === id; });
    var etappen = []; tage.forEach(function (t, i) { if (t.etappe && (!etappen.length || etappen[etappen.length - 1].n !== t.etappe)) etappen.push({ n: t.etappe, i: i, von: t.tag }); });
    etappen.forEach(function (e, k) { var bis = (etappen[k + 1] ? tage[etappen[k + 1].i - 1] : tage[tage.length - 1]).tag; e.label = e.n + ' · ' + (e.von === bis ? 'Tag ' + e.von : 'Tag ' + e.von + '–' + bis); });
    var zeigeEtappen = tage.length > 6 || el.dataset.etappen === 'ja';
    var kompakt = el.dataset.variante !== 'voll' && !/ansicht=voll/.test(location.search);
    var karte = p.karte_desktop ? '<picture>' + (p.karte_mobil ? '<source media="(max-width:767px)" srcset="' + esc(p.karte_mobil.replace('/transf/none/', '/transf/dimension=900x10000:format=png/')) + '">' : '') + '<img class="ct-karte" src="' + esc(p.karte_desktop.replace('/transf/none/', '/transf/dimension=1400x10000:format=png/')) + '" alt="Routenkarte ' + esc(p.titel) + '" loading="lazy"></picture>' : '';
    var BL = [];
    var karten = tage.map(function (t, i) {
      var b = liste(t.bilder), c = liste(t.bildunterschriften), start = BL.length;
      b.forEach(function (s, j) { BL.push({ src: s, cap: 'Tag ' + t.tag + ': ' + (c[j] || t.titel) }); });
      var nT = 3;
      var th = stil2() && kompakt ? (b.length ? tagFotos(b, c, start) : '') : b.slice(0, nT).map(function (s, j) { return '<button type="button" data-b="' + (start + j) + '" aria-label="' + esc(c[j] || 'Foto vergrößern') + '"><img src="' + esc(img(s, 400)) + '" alt="' + esc(c[j] || '') + '" loading="lazy">' + (j === nT - 1 && b.length > nT ? '<span class="mehr">+' + (b.length - nT) + '</span>' : '') + '</button>'; }).join('');
      if (kompakt) return '<article class="ct-tag" data-i="' + i + '"><span class="ct-label">Tag ' + esc(t.tag) + '</span><h3>' + esc(t.titel) + '</h3>' + (t.untertitel ? '<div class="ct-sub">' + esc(t.untertitel) + '</div>' : '') + '<div class="ct-txt">' + esc(t.text) + (t.mahlzeiten ? ' <span class="ct-mahl-k">(' + esc(t.mahlzeiten) + ')</span>' : '') + '</div><div class="ct-mehrteil">' + mehrteil(t, th, D) + '</div><button type="button" class="ct-mehr-btn" aria-expanded="false"><span>Mehr</span>' + ico('rechts') + '</button></article>';
      return '<article class="ct-tag" data-i="' + i + '"><span class="ct-label">Tag ' + esc(t.tag) + '</span><h3>' + esc(t.titel) + '</h3>' + (t.untertitel ? '<div class="ct-sub">' + esc(t.untertitel) + '</div>' : '') + (t.start || t.dauer ? '<div class="ct-zeit">' + ico('uhr') + '<span>' + (t.start ? 'Start: ' + esc(t.start) : '') + (t.start && t.dauer ? ' · ' : '') + (t.dauer ? 'Dauer: ' + esc(t.dauer) : '') + '</span></div>' : '') + '<div class="ct-txt">' + esc(t.text) + '</div>' + (th ? '<div class="ct-thumbs">' + th + '</div>' : '') + (t.mahlzeiten ? '<div class="ct-mahl">Mahlzeiten: ' + esc(t.mahlzeiten) + ' (F = Frühstück, M = Mittag, A = Abend)</div>' : '') + '</article>';
    }).join('');
    el.innerHTML = karte + '<div class="ct-rv-leiste"><div class="ct-etappen">' + (zeigeEtappen ? etappen.map(function (e, k) { return '<button type="button" data-i="' + e.i + '"' + (k ? '' : ' class="on"') + '>' + esc(e.label) + '</button>'; }).join('') : '<span class="ct-klein">' + tage.length + ' Tage · ' + esc(p.route) + '</span>') + '</div><div class="ct-pfeile"><button class="ct-pfeil" type="button" data-d="-1" aria-label="Zurück">' + ico('links') + '</button><button class="ct-pfeil" type="button" data-d="1" aria-label="Weiter">' + ico('rechts') + '</button></div></div><div class="ct-spur" tabindex="0" aria-label="Reiseverlauf Tag für Tag">' + karten + '</div>';
    tagFotosStart(el);
    var spur = el.querySelector('.ct-spur'), cards = [].slice.call(spur.children);
    if (kompakt) {
      spur.classList.add('zu');
      spur.insertAdjacentHTML('afterend', '<p class="ct-legende">Mahlzeiten: F = Frühstück · M = Mittagessen · A = Abendessen</p>');
      spur.addEventListener('click', function (e) {
        var b = e.target.closest('.ct-mehr-btn'); if (!b) return;
        var auf = !spur.classList.toggle('zu');
        [].forEach.call(spur.querySelectorAll('.ct-mehr-btn'), function (x) { x.setAttribute('aria-expanded', String(auf)); x.firstChild.textContent = auf ? 'Weniger' : 'Mehr'; });
      });
    }
    var huelle = document.createElement('div'); huelle.className = 'ct-spur-huelle';
    spur.parentNode.insertBefore(huelle, spur); huelle.appendChild(spur);
    var pf = el.querySelector('.ct-rv-leiste .ct-pfeile'); pf.classList.add('ct-pfeile-ueber'); huelle.appendChild(pf);
    function geh(i) { i = Math.max(0, Math.min(cards.length - 1, i)); spur.scrollTo({ left: cards[i].offsetLeft - spur.offsetLeft, behavior: 'smooth' }); }
    function akt() {
      var i = Math.round(spur.scrollLeft / (cards[0].offsetWidth + 16));
      var p0 = el.querySelector('[data-d="-1"]'), p1 = el.querySelector('[data-d="1"]');
      p0.disabled = spur.scrollLeft < 4; p1.disabled = spur.scrollLeft + spur.clientWidth >= spur.scrollWidth - 4;
      var on = 0; etappen.forEach(function (e, k) { if (i >= e.i) on = k; });
      [].forEach.call(el.querySelectorAll('.ct-etappen button'), function (b, k) { b.classList.toggle('on', k === on); });
      return i;
    }
    el.querySelector('.ct-pfeile').addEventListener('click', function (e) { var b = e.target.closest('.ct-pfeil'); if (!b) return; var w = cards[0].offsetWidth + 16, n = Math.max(1, Math.floor(spur.clientWidth / w)); geh(akt() + n * (+b.dataset.d)); });
    el.querySelector('.ct-etappen').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) geh(+b.dataset.i); });
    spur.addEventListener('scroll', akt, { passive: true }); setTimeout(akt, 50);
    spur.addEventListener('click', function (e) { var b = e.target.closest('[data-b]'); if (b) lightbox(BL, +b.dataset.b); });
    var k = el.querySelector('.ct-karte'); if (k) k.addEventListener('click', function () { lightbox([{ src: (innerWidth < 768 && p.karte_mobil ? p.karte_mobil : p.karte_desktop).replace('/transf/none/', '/transf/dimension=2400x10000:format=png/'), cap: 'Routenkarte ' + p.titel }], 0); });
  };

  C.unterkuenfte = function (el, D) {
    var id = el.dataset.id;
    var st = (D.stationen || []).filter(function (s) { return s.produkt_id === id; }).sort(function (a, b) { return a.reihenfolge - b.reihenfolge; });
    el.innerHTML = '<div class="ct-rv-leiste ct-uk-nav" style="display:none;margin-top:0"><span></span><div class="ct-pfeile"><button class="ct-pfeil" type="button" data-d="-1" aria-label="Zurück">' + ico('links') + '</button><button class="ct-pfeil" type="button" data-d="1" aria-label="Weiter">' + ico('rechts') + '</button></div></div><div class="ct-spur ct-uk-spur">' + st.map(function (s) {
      var u = D.U[s.unterkunft_id] || {};
      var alt = liste(s.alternativen).map(function (a) { var x = D.U[a]; return x ? '<a href="' + esc(x.url) + '">' + esc(x.name) + '</a> (' + esc(x.kategorie) + ')' : ''; }).filter(Boolean);
      return '<div class="ct-uk">' + (u.bild ? '<img src="' + esc(img(u.bild, 700)) + '" alt="' + esc(u.name) + '" loading="lazy">' : '') + '<div class="ct-uk-body"><span class="ct-label">' + esc(s.ort) + ' · ' + esc(s.naechte) + (s.naechte == 1 ? ' Nacht' : ' Nächte') + (s.hinweis ? ' · ' + esc(s.hinweis) : '') + '</span><h3>' + esc(u.name) + '<span>' + esc(u.kategorie) + '</span></h3><p style="font-size:15px;margin:0">' + esc(u.kurz) + '</p>' + (u.url ? '<a class="ct-link" href="' + esc(u.url) + '">Zur Unterkunft →</a>' : '') + (alt.length ? '<div class="ct-alt">Alternativ möglich: ' + alt.join(', ') + '</div>' : '') + '</div></div>';
    }).join('') + '</div>';
    var sp = el.querySelector('.ct-uk-spur'), nav = el.querySelector('.ct-uk-nav'), pf = nav.querySelector('.ct-pfeile');
    var hu = document.createElement('div'); hu.className = 'ct-spur-huelle'; sp.parentNode.insertBefore(hu, sp); hu.appendChild(sp);
    pf.classList.add('ct-pfeile-ueber'); hu.appendChild(pf); nav.parentNode.removeChild(nav);
    function ukAkt() { pf.querySelector('[data-d="-1"]').disabled = sp.scrollLeft < 4; pf.querySelector('[data-d="1"]').disabled = sp.scrollLeft + sp.clientWidth >= sp.scrollWidth - 4; }
    sp.addEventListener('scroll', ukAkt, { passive: true }); setTimeout(ukAkt, 80);
    pf.addEventListener('click', function (e) { var b = e.target.closest('[data-d]'); if (b) sp.scrollBy({ left: (+b.dataset.d) * sp.clientWidth * 0.9, behavior: 'smooth' }); });
  };

  C.formular = function (el) {
    var feld = function (t, inhalt, voll, frei) { return '<label' + (voll ? ' class="voll"' : '') + '>' + t + (frei ? ' <i>(optional)</i>' : '') + inhalt + '</label>'; };
    var ein = function (typ, ph) { return '<input type="' + typ + '"' + (ph ? ' placeholder="' + ph + '"' : '') + '>'; };
    var wahl = function (l) { return '<select>' + l.map(function (x) { return '<option>' + x + '</option>'; }).join('') + '</select>'; };
    var gb = el.dataset.art === 'gaestebuch';
    el.innerHTML = '<form class="ct-form" novalidate>' + (gb
      ? feld('Euer Name', ein('text')) + feld('E-Mail-Adresse', ein('email'), 0, 1) + feld('Euer Bericht', '<textarea></textarea>', 1)
      : feld('Euer Name', ein('text')) + feld('E-Mail-Adresse', ein('email')) +
        feld('Worum geht es?', wahl(['Bitte wählen', 'Tagestour', 'Reisebaustein', 'Rundreise', 'Ganz eigene Route', 'Allgemeine Frage'])) + feld('Reisezeitraum', ein('text', 'z. B. Februar 2027, etwa 14 Tage'), 0, 1) +
        feld('Personen', ein('text', 'z. B. 2 Erwachsene, 1 Kind (9 Jahre)'), 0, 1) + feld('Unterkunft', wahl(['Noch offen', 'Einfach und landestypisch', 'Mittelklasse', 'Gehoben']), 0, 1) +
        feld('Eure Vorstellungen', '<textarea placeholder="Was reizt Euch an Kolumbien? Natur, Kultur, Wandern, Kaffee, Strand …"></textarea>', 1)) +
      '<button type="submit">' + (gb ? 'Bericht absenden' : 'Nachricht senden') + '</button><p class="voll" role="status">Es gilt unsere Datenschutzerklärung.</p></form>';
    el.querySelector('form').addEventListener('submit', function (e) { e.preventDefault(); el.querySelector('[role=status]').textContent = 'Entwurf: Dieses Formular sendet noch nichts.'; });
  };
  C.gaestebuch = function (el) {
    if (istEditor()) return;
    var ul = el.querySelector('.com-list-noava') || document.querySelector('.j-comment .com-list-noava'); if (!ul) return;
    var l = [].slice.call(ul.children).filter(function (x) { return x.querySelector('.commententry'); }), n = 6, ges = +el.dataset.gesamt || l.length;
    function messe(li) {
      if (li.querySelector('.ct-gb-mehr') || li.style.display === 'none') return;
      li.classList.add('kurz'); var t = li.querySelector('.commententry');
      if (t.scrollHeight <= t.clientHeight + 2) { li.classList.remove('kurz'); return; }
      var b = document.createElement('button'); b.type = 'button'; b.className = 'ct-gb-mehr'; b.textContent = 'Weiterlesen'; b.setAttribute('aria-expanded', 'false');
      b.onclick = function () { var k = li.classList.toggle('kurz'); b.textContent = k ? 'Weiterlesen' : 'Weniger anzeigen'; b.setAttribute('aria-expanded', String(!k)); };
      li.appendChild(b);
    }
    function messeAlle() { l.forEach(messe); }
    messeAlle();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(messeAlle);
    window.addEventListener('load', function () { setTimeout(messeAlle, 300); });
    l.forEach(function (li, i) { var z = li.querySelector('.number'); if (!z) { z = document.createElement('strong'); z.className = 'number'; li.insertBefore(z, li.firstChild); } z.textContent = '#' + (l.length - i); });
    var jahr = ((l.length && l[l.length - 1].querySelector('em') || {}).textContent || '').match(/\d{4}/), anz = document.createElement('p');
    anz.className = 'ct-gb-anzahl'; anz.textContent = l.length + ' Berichte' + (jahr ? ' seit ' + jahr[0] : ''); ul.before(anz);
    if (el.dataset.alle) return;
    var stand = document.createElement('p'); stand.className = 'ct-gb-stand'; ul.after(stand);
    var alle = document.createElement('button'); alle.type = 'button'; alle.className = 'ct-gb-alle'; alle.textContent = 'Weitere Berichte anzeigen'; stand.after(alle);
    function zeige() { l.forEach(function (li, i) { li.style.display = i < n ? '' : 'none'; }); stand.textContent = Math.min(n, l.length) + ' von ' + ges + ' Berichten'; alle.style.display = n < l.length ? '' : 'none'; }
    alle.onclick = function () { n += 6; zeige(); messeAlle(); };
    zeige();
  };
  C.partnerkarte = function (el, D) {
    var m = String(txt(D, 'karte-meta')).split(',').map(Number), l = (D.partner || []).filter(function (p) { return p.status === 'aktiv' && p.lat; });
    if (m.length < 6 || !l.length) return;
    var gr = [['de', 'Betreuung auf Deutsch'], ['opt', 'Deutsch auf Wunsch möglich'], ['es', 'Betreuung auf Spanisch oder Englisch']];
    var art = function (p) { return /deutsch/i.test(p.sprache) ? 'de' : /deutsch/i.test(p.option) ? 'opt' : 'es'; };
    var land = Object.keys(RK).map(function (t) { return '<path d="' + rkInKarte(RK[t], m) + '"/>'; }).join('');
    var orte = l.map(function (p) {
      var x = (+p.lon - m[0]) * m[2] * m[3], y = (m[1] - +p.lat) * m[3], li = p.beschriftung === 'links';
      return '<circle class="ct-pt-' + art(p) + '" cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="6"/><text x="' + (x + (li ? -10 : 10)).toFixed(1) + '" y="' + (y + 4.5).toFixed(1) + '"' + (li ? ' text-anchor="end"' : '') + '>' + esc(p.ort.split(' & ')[0]) + '</text>';
    }).join('');
    el.innerHTML = '<div class="ct-partner"><svg viewBox="-45 0 ' + (m[4] + 50) + ' ' + (m[5] + 4) + '" role="img" aria-label="Kolumbienkarte mit unseren Partnern vor Ort">' + land + orte + '</svg><div>' + gr.map(function (g) {
      var z = l.filter(function (p) { return art(p) === g[0]; });
      return z.length ? '<div class="ct-pt-gr"><h3><i class="ct-pt-' + g[0] + '"></i>' + g[1] + '</h3><dl>' + z.map(function (p) { return '<div><dt>' + esc(p.ort) + '</dt><dd>' + esc(p.sprache) + (p.option ? ', auf Wunsch ' + esc(p.option) : '') + '</dd></div>'; }).join('') + '</dl></div>' : '';
    }).join('') + '</div></div>';
  };
  C.zitate = function (el, D) {
    var id = el.dataset.id, p = D.P[id] || {};
    var z = (D.zitate || []).filter(function (x) { return id && x.produkt_id === id; });
    var reg = el.dataset.region;
    if (reg && z.length < 2) z = z.concat((D.zitate || []).filter(function (x) { return !x.produkt_id && x.region === reg && z.indexOf(x) < 0; }));
    if (z.length < 2) z = z.concat((D.zitate || []).filter(function (x) { return !x.produkt_id && ((p.region && x.region === p.region) || x.allgemein === 'ja') && z.indexOf(x) < 0; }));
    if (+el.dataset.max) z = z.slice(0, +el.dataset.max);
    if (!z.length) return;
    var i = 0;
    el.innerHTML = '<div class="ct-zitate"><svg width="34" height="26" viewBox="0 0 34 26" aria-hidden="true" style="margin-bottom:10px"><path fill="#d8d8c4" d="M0 26V15C0 6 5 1 13 0l1 4c-4 1-7 4-7 9h6v13zm20 0V15c0-9 5-14 13-15l1 4c-4 1-7 4-7 9h6v13z"/></svg><blockquote class="ct-zitat"></blockquote><div class="ct-zitat-wer"></div>' + (z.length > 1 ? '<div class="ct-zitat-nav"><button class="ct-pfeil" type="button" data-d="-1" aria-label="Vorheriges Zitat">' + ico('links') + '</button><div class="ct-dots">' + z.map(function () { return '<i></i>'; }).join('') + '</div><button class="ct-pfeil" type="button" data-d="1" aria-label="Nächstes Zitat">' + ico('rechts') + '</button></div>' : '') + '</div>';
    function zeige() { var x = z[i]; el.querySelector('.ct-zitat').textContent = '„' + x.text + '“'; el.querySelector('.ct-zitat-wer').innerHTML = [esc(x.namen), esc(x.datum), x.link ? '<a href="' + esc(x.link) + '">' + esc(x.quelle) + '</a>' : esc(x.quelle)].filter(Boolean).join(' · '); [].forEach.call(el.querySelectorAll('.ct-dots i'), function (d, j) { d.classList.toggle('on', j === i); }); }
    var nav = el.querySelector('.ct-zitat-nav'); if (nav) nav.addEventListener('click', function (e) { var b = e.target.closest('[data-d]'); if (!b) return; i = (i + (+b.dataset.d) + z.length) % z.length; zeige(); });
    zeige();
  };

  var ROUTEN = {
    'RB-AND-BOG': {
      orte: [['Bogotá', 4.711, -74.072, 'u'], ['Zipaquirá', 5.022, -74.005, 'l'], ['Ráquira', 5.538, -73.633, 'l'], ['Villa de Leyva', 5.633, -73.525, 'r'], ['Puente de Boyacá', 5.449, -73.364, 'r']],
      wege: [[4.711, -74.072, 4.918, -74.026, 5.022, -74.005, 5.307, -73.816, 5.385, -73.686, 5.538, -73.633, 5.633, -73.525], [5.633, -73.525, 5.493, -73.486, 5.449, -73.364, 5.366, -73.521, 5.146, -73.685, 4.965, -73.913, 4.711, -74.072]],
      fluege: [[0, 80], [0, 262, 'ab']]
    },
    'RB-AND-SAT': {
      orte: [['San Agustín', 1.884, -76.270, 'l'], ['Pitalito', 1.857, -76.086, 'u', 'f'], ['Tatacoa-Wüste', 3.233, -75.170, 'r'], ['Neiva', 2.950, -75.294, 'l', 'f']],
      wege: [[1.884, -76.270, 1.862, -76.160, 1.857, -76.086, 2.060, -75.790, 2.196, -75.627, 2.386, -75.546, 2.580, -75.450, 2.950, -75.294, 3.219, -75.218, 3.233, -75.170]],
      fluege: [[1, 28], [3, 60, 'ab']]
    },
    'RB-AND-MDE': {
      orte: [['Medellín', 6.250, -75.566, 'o'], ['Rionegro', 6.164, -75.423, 'u', 'f'], ['Guatapé & El Peñol', 6.233, -75.158, 'r']],
      wege: [[6.164, -75.423, 6.190, -75.470, 6.205, -75.520, 6.250, -75.566], [6.250, -75.566, 6.270, -75.500, 6.240, -75.400, 6.200, -75.330, 6.218, -75.245, 6.233, -75.158]],
      fluege: [[0, 225], [1, 95]]
    },
    'RB-AND-EJE': {
      orte: [['Pereira', 4.8133, -75.6961, 'l'], ['Panorama-Tour', 5.170, -75.775, 'l'], ['Salento', 4.637, -75.570, 'u'], ['Valle de Cocora', 4.638, -75.487, 'r'], ['Kaffee-Hacienda', 4.676, -75.720, 'l']],
      wege: [[4.8133, -75.6961, 4.920, -75.715, 5.050, -75.780, 5.170, -75.775, 5.100, -75.722, 4.960, -75.678, 4.8133, -75.6961], [4.8133, -75.6961, 4.745, -75.660, 4.670, -75.615, 4.637, -75.570, 4.640, -75.525, 4.638, -75.487], [4.637, -75.570, 4.660, -75.630, 4.674, -75.658, 4.676, -75.720], [4.676, -75.720, 4.745, -75.718, 4.8133, -75.6961]],
      fluege: [[0, 115, 'an', -1], [0, 50, 'ab']]
    },
    'RB-PK-MPX': {
      orte: [['Mompox', 9.2417, -74.4264, 'r'], ['Ciénaga de Pijiño', 9.360, -74.530, 'o'], ['Cartagena', 10.391, -75.479, 'l']],
      wege: [['boot', 9.2417, -74.4264, 9.300, -74.470, 9.360, -74.530], [9.2417, -74.4264, 9.215, -74.560, 9.242, -74.750, 9.450, -74.950, 9.715, -75.120, 9.880, -75.200, 10.140, -75.330, 10.330, -75.410, 10.391, -75.479]],
      fluege: [[0, 195, 'an', -1], [0, 242, 'ab', -1]]
    },
    'RB-PK-TAY': {
      orte: [['Santa Marta', 11.1196, -74.2306, 'l', 'f'], ['El Zaíno', 11.2855, -73.9945, 'r'], ['Cabo San Juan', 11.330, -74.053, 'o']],
      wege: [[11.1196, -74.2306, 11.170, -74.205, 11.215, -74.172, 11.236, -74.128, 11.258, -74.070, 11.272, -74.025, 11.2855, -73.9945], ['fein', 11.2855, -73.9945, 11.306, -74.003, 11.316, -74.030, 11.324, -74.046, 11.330, -74.053]],
      fluege: [[0, 202, 'an'], [0, 162, 'ab', -1]]
    },
    'RB-PK-CTG': {
      orte: [['Cartagena', 10.4236, -75.5495, 'l'], ['La Boquilla', 10.478, -75.493, 'r']],
      wege: [[10.4236, -75.5495, 10.440, -75.528, 10.460, -75.510, 10.478, -75.493]],
      fluege: [[0, 145, 'an', -1], [0, 198, 'ab']]
    },
    'RB-PK-MUC': {
      orte: [['Cartagena', 10.4424, -75.5130, 'o', 'f'], ['Isla Múcura', 9.784, -75.862, 'l']],
      wege: [['boot', 10.4424, -75.5130, 10.418, -75.548, 10.330, -75.585, 10.220, -75.680, 10.100, -75.765, 9.950, -75.825, 9.784, -75.862]],
      fluege: [[0, 165, 'an'], [0, 128, 'ab', -1]]
    },
    'RB-PK-NQUI': {
      orte: [['Nuquí', 5.7096, -77.2611, 'l', 'f'], ['Ecolodge', 5.600, -77.370, 'l']],
      wege: [['boot', 5.7096, -77.2611, 5.700, -77.292, 5.665, -77.335, 5.628, -77.362, 5.600, -77.370]],
      fluege: [[0, 50, 'an', -1], [0, 100, 'ab']]
    },
    'RB-LLA-YPL': {
      orte: [['Yopal', 5.3237, -72.4225, 'u'], ['San Luis de Palenque', 5.4219, -71.7314, 'o']],
      wege: [[5.3237, -72.4225, 5.318, -72.300, 5.345, -72.150, 5.380, -72.020, 5.405, -71.880, 5.4219, -71.7314]],
      fluege: [[0, 240, 'an', -1], [0, 268, 'ab']]
    },
    'RB-LLA-CC': {
      orte: [['La Macarena', 2.1828, -73.7853, 'u'], ['Caño Cristales', 2.265, -73.800, 'l']],
      wege: [['boot', 2.1828, -73.7853, 2.177, -73.805, 2.178, -73.825, 2.186, -73.842], [2.186, -73.842, 2.205, -73.838, 2.230, -73.826, 2.250, -73.812, 2.265, -73.800]],
      fluege: [[0, 30, 'an', -1], [0, 62, 'ab']]
    },
    'RB-LLA-GUA': {
      orte: [['San José', 2.5729, -72.6459, 'r'], ['Raudal del Guayabero', 2.420, -72.820, 'l'], ['Cerro Azul', 2.450, -72.720, 'r'], ['Puerta de Orión', 2.5108, -72.7073, 'r']],
      wege: [['boot', 2.5729, -72.6459, 2.566, -72.668, 2.520, -72.730, 2.470, -72.790, 2.420, -72.820], [2.5729, -72.6459, 2.545, -72.672, 2.5108, -72.7073, 2.480, -72.716, 2.450, -72.720]],
      fluege: [[0, 305, 'an', -1], [0, 335, 'ab']]
    },
    'RB-LLA-AMZ': {
      orte: [['Leticia', -4.2153, -69.9406, 'r'], ['Reserve (Peru)', -3.985, -70.150, 'l'], ['Isla de los Micos', -3.860, -70.290, 'r'], ['Lagos de Tarapoto', -3.780, -70.470, 'o']],
      wege: [['boot', -4.2153, -69.9406, -4.150, -69.968, -4.060, -70.042, -3.985, -70.150], ['boot', -3.985, -70.150, -3.930, -70.205, -3.860, -70.290, -3.800, -70.365, -3.780, -70.470]],
      fluege: [[0, 15, 'an', -1], [0, 48, 'ab']]
    },
    'RR-ASM': {
      orte: [['Bogotá', 4.711, -74.072], ['Neiva', 2.936, -75.281], ['Tatacoa-Wüste', 3.233, -75.170], ['Tierradentro', 2.583, -76.033], ['San Agustín', 1.884, -76.270], ['Popayán', 2.444, -76.614], ['Cali', 3.451, -76.532]],
      wege: [['flug', 4.711, -74.072, 2.936, -75.281], [2.936, -75.281, 3.233, -75.170], [3.233, -75.170, 2.936, -75.281, 2.390, -75.890, 2.583, -76.033], [2.583, -76.033, 2.390, -75.890, 2.100, -75.950, 1.884, -76.270], [1.884, -76.270, 2.100, -76.350, 2.330, -76.500, 2.444, -76.614], [2.444, -76.614, 2.612, -76.381, 3.000, -76.480, 3.451, -76.532]]
    },
    'RR-CCM': {
      orte: [['Cartagena', 10.391, -75.479], ['Islas del Rosario', 10.170, -75.750], ['Santa Marta', 11.240, -74.200], ['Tayrona Nationalpark', 11.2855, -73.9945]],
      wege: [['boot', 10.391, -75.479, 10.300, -75.620, 10.170, -75.750], [10.391, -75.479, 10.620, -75.250, 10.960, -74.800, 11.000, -74.500, 11.240, -74.200], [11.240, -74.200, 11.2855, -73.9945]]
    },
    'RR-ACM': {
      orte: [['Bogotá', 4.711, -74.072], ['Zipaquirá', 5.022, -74.004], ['Pereira', 4.813, -75.696], ['Salento', 4.637, -75.570], ['Valle de Cocora', 4.638, -75.487], ['Filandia', 4.674, -75.658]],
      wege: [[4.711, -74.072, 5.022, -74.004], [4.711, -74.072, 4.300, -74.800, 4.438, -75.232, 4.520, -75.640, 4.813, -75.696], [4.813, -75.696, 4.637, -75.570, 4.638, -75.487], [4.637, -75.570, 4.674, -75.658, 4.813, -75.696]]
    },
    'RR-CLA': {
      orte: [['Bogotá', 4.711, -74.072], ['Zipaquirá', 5.022, -74.004], ['Kaffeezone', 4.75, -75.65], ['Cartagena', 10.391, -75.479], ['Islas del Rosario', 10.170, -75.750], ['Santa Marta', 11.240, -74.200], ['Tayrona Nationalpark', 11.2855, -73.9945]],
      wege: [[4.711, -74.072, 5.022, -74.004], ['flug', 4.711, -74.072, 4.75, -75.65], ['flug', 4.75, -75.65, 10.391, -75.479], ['boot', 10.391, -75.479, 10.300, -75.620, 10.170, -75.750], [10.391, -75.479, 10.620, -75.250, 10.960, -74.800, 11.000, -74.500, 11.240, -74.200, 11.2855, -73.9945], ['flug', 11.240, -74.200, 4.711, -74.072]]
    },
    'RR-RIQ': {
      orte: [['Bogotá', 4.711, -74.072], ['Zipaquirá', 5.022, -74.004], ['Villa de Leyva', 5.633, -73.524], ['Tatacoa-Wüste', 3.233, -75.170], ['San Agustín', 1.884, -76.270], ['Popayán', 2.444, -76.614], ['Kaffeezone', 4.75, -75.65], ['Cartagena', 10.391, -75.479], ['Isla Múcura', 9.784, -75.862]],
      wege: [[4.711, -74.072, 5.022, -74.004, 5.633, -73.524], [4.711, -74.072, 4.300, -74.800, 3.700, -75.100, 3.233, -75.170], [3.233, -75.170, 2.936, -75.281, 2.500, -75.650, 2.100, -75.950, 1.884, -76.270], [1.884, -76.270, 2.100, -76.350, 2.330, -76.500, 2.444, -76.614], [2.444, -76.614, 3.000, -76.480, 3.451, -76.532, 3.900, -76.300, 4.400, -76.000, 4.746, -75.910, 4.75, -75.65], ['flug', 4.75, -75.65, 10.391, -75.479], ['boot', 10.391, -75.479, 10.100, -75.700, 9.784, -75.862], ['flug', 10.391, -75.479, 4.711, -74.072]]
    }
  };
  var FLZ = 'M0,-8 C1.2,-8 1.6,-6.5 1.6,-5 V-1.6 L8,2.4 V4.4 L1.6,2.4 V5.6 L3.6,7.2 V8.6 L0,7.6 L-3.6,8.6 V7.2 L-1.6,5.6 V2.4 L-8,4.4 V2.4 L-1.6,-1.6 V-5 C-1.6,-6.5 -1.2,-8 0,-8Z';
  function autoRoute(p, D) {
    var O = {}; (D.orte || []).forEach(function (o) { O[String(o.name).trim().toLowerCase()] = o; });
    var R = { orte: [], wege: [[]], fluege: [] };
    String(p.route || '').split(/\s*·\s*|\s+und\s+/).forEach(function (n) {
      var o = O[n.trim().toLowerCase()]; if (!o || !o.lat) return;
      var la = +o.lat, lo = +o.lon, nah = R.orte.filter(function (r) { return Math.abs(r[1] - la) + Math.abs(r[2] - lo) < 0.2; })[0];
      if (nah) { if (nah !== R.orte[0]) nah[0] += ' & ' + o.name; return; }
      R.orte.push([o.name, la, lo]); R.wege[0].push(la, lo);
    });
    return R;
  }
  function routeVon(p, D) { return ROUTEN[p.id] || autoRoute(p, D); }
  function kurve(q) {
    var f = function (v) { return v.toFixed(1); }, d = 'M' + f(q[0][0]) + ',' + f(q[0][1]);
    for (var i = 0; i < q.length - 1; i++) {
      var a = q[Math.max(0, i - 1)], b = q[i], c = q[i + 1], e = q[Math.min(q.length - 1, i + 2)];
      d += ' C' + f(b[0] + (c[0] - a[0]) / 6) + ',' + f(b[1] + (c[1] - a[1]) / 6) + ' ' + f(c[0] - (e[0] - b[0]) / 6) + ',' + f(c[1] - (e[1] - b[1]) / 6) + ' ' + f(c[0]) + ',' + f(c[1]);
    }
    return d;
  }
  function routenSvg(R, W, H) {
    if (!R.orte.length) return '';
    var n = R.orte.length, la0 = 0; R.orte.forEach(function (o) { la0 += o[1] / n; });
    var c = Math.cos(la0 * Math.PI / 180), fs = 12.5, f = function (v) { return v.toFixed(1); };
    var P = function (la, lo) { return [lo * c, -la]; };
    var pts = R.orte.map(function (o) { var q = P(o[1], o[2]); return { x: q[0], y: q[1], t: o[0], s: o[3], tw: o[0].length * fs * 0.56 + 9, fh: o[4] === 'f' }; });
    var xs = pts.map(function (q) { return q.x; }), mx = (Math.min.apply(null, xs) + Math.max.apply(null, xs)) / 2;
    pts.forEach(function (q) {
      if (!q.s) q.s = pts.length > 1 && q.x < mx ? 'l' : 'r';
      q.e = q.s === 'l' ? [q.tw, 7, 10, 8] : q.s === 'r' ? [7, q.tw, 10, 8] : q.s === 'o' ? [q.tw / 2, q.tw / 2, 24, 7] : [q.tw / 2, q.tw / 2, 7, 24];
    });
    var L = W * 0.17;
    (R.fluege || []).forEach(function (fl) {
      var q = pts[fl[0]]; if (!q) return; var r = fl[1] * Math.PI / 180, dx = Math.sin(r) * L, dy = -Math.cos(r) * L;
      (q.fl = q.fl || []).push([dx, dy, fl[2], fl[3] || 1]); q.e[0] = Math.max(q.e[0], -dx + 4); q.e[1] = Math.max(q.e[1], dx + 4); q.e[2] = Math.max(q.e[2], -dy + 4); q.e[3] = Math.max(q.e[3], dy + 4);
    });
    var all = pts.slice();
    R.wege.forEach(function (w) { for (var i = typeof w[0] === 'string' ? 1 : 0; i < w.length; i += 2) { var q = P(w[i], w[i + 1]); all.push({ x: q[0], y: q[1], e: [3, 3, 3, 3] }); } });
    function box(k) { var b = [1e9, 1e9, -1e9, -1e9]; all.forEach(function (q) { b[0] = Math.min(b[0], q.x * k - q.e[0]); b[2] = Math.max(b[2], q.x * k + q.e[1]); b[1] = Math.min(b[1], q.y * k - q.e[2]); b[3] = Math.max(b[3], q.y * k + q.e[3]); }); return b; }
    var k = 900, b = box(k);
    while (k > 20 && (b[2] - b[0] > W - 20 || b[3] - b[1] > H - 12)) { k *= 0.97; b = box(k); }
    var ox = (W - b[2] - b[0]) / 2, oy = (H - b[3] - b[1]) / 2, X = function (q) { return [q[0] * k + ox, q[1] * k + oy]; };
    var s = '';
    R.wege.forEach(function (w) { var art = typeof w[0] === 'string' ? w[0] : '', q = []; for (var i = art ? 1 : 0; i < w.length; i += 2) q.push(X(P(w[i], w[i + 1]))); if (q.length > 1) s += '<path class="weg' + (art ? ' ' + art : '') + '" d="' + kurve(q) + '"/>'; });
    pts.forEach(function (q) {
      var p = X([q.x, q.y]);
      (q.fl || []).forEach(function (v) {
        var a = [p[0] + v[0], p[1] + v[1]], m = [(a[0] + p[0]) / 2 - v[1] * 0.22 * v[3], (a[1] + p[1]) / 2 + v[0] * 0.22 * v[3]];
        var z = [0.25 * a[0] + 0.5 * m[0] + 0.25 * p[0], 0.25 * a[1] + 0.5 * m[1] + 0.25 * p[1]], w = Math.atan2(p[1] - a[1], p[0] - a[0]) * 180 / Math.PI + (v[2] === 'ab' ? 270 : 90);
        s += '<path class="flug" d="M' + f(a[0]) + ',' + f(a[1]) + ' Q' + f(m[0]) + ',' + f(m[1]) + ' ' + f(p[0]) + ',' + f(p[1]) + '"/><path class="flz" transform="translate(' + f(z[0]) + ' ' + f(z[1]) + ') rotate(' + Math.round(w) + ') scale(.62)" d="' + FLZ + '"/>';
      });
      s += q.fh ? '<circle class="fh" cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="7.5"/><path class="flz" transform="translate(' + f(p[0]) + ' ' + f(p[1]) + ') rotate(45) scale(.55)" d="' + FLZ + '"/>' : '<circle class="pkt" cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="3.9"/>';
      var g = q.fh ? 4 : 0, tx = q.s === 'l' ? p[0] - 9 - g : q.s === 'r' ? p[0] + 9 + g : p[0], ty = q.s === 'o' ? p[1] - 10 - g : q.s === 'u' ? p[1] + 19 + g : p[1] + 4.4;
      s += '<text x="' + f(tx) + '" y="' + f(ty) + '"' + (q.s === 'l' ? ' text-anchor="end"' : q.s === 'o' || q.s === 'u' ? ' text-anchor="middle"' : '') + '>' + esc(q.t) + '</text>';
    });
    return '<svg class="ct-mk" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="xMidYMid meet" aria-hidden="true">' + s + '</svg>';
  }
  function miniKarte(p, D) { return p.typ === 'RR' ? (landKarte(p, D) || routenSvg(routeVon(p, D), 320, 243)) : routenSvg(routeVon(p, D), 320, 243); }
  function landKarte(p, D) {
    var R = routeVon(p, D), m = String(txt(D, 'karte-meta')).split(',').map(Number);
    if (!R.orte.length || m.length < 6 || !(D.karte || []).length) return '';
    if (!LAGE) LAGE = D.karte.map(function (k) { return '<path d="' + esc(k.d) + '"/>'; }).join('');
    var f = function (v) { return v.toFixed(1); }, Q = function (la, lo) { return [(lo - m[0]) * m[2] * m[3], (m[1] - la) * m[3]]; }, s = '';
    R.wege.forEach(function (w) {
      var art = typeof w[0] === 'string' ? w[0] : '', q = []; for (var i = art ? 1 : 0; i < w.length; i += 2) q.push(Q(w[i], w[i + 1]));
      if (art === 'flug' && q.length === 2) {
        var a = q[0], b = q[1], dx = b[0] - a[0], dy = b[1] - a[1], m = [(a[0] + b[0]) / 2 + dy * 0.18, (a[1] + b[1]) / 2 - dx * 0.18];
        var z = [0.25 * a[0] + 0.5 * m[0] + 0.25 * b[0], 0.25 * a[1] + 0.5 * m[1] + 0.25 * b[1]], r = Math.atan2(dy, dx) * 180 / Math.PI + 90;
        s += '<path class="flug" d="M' + f(a[0]) + ',' + f(a[1]) + ' Q' + f(m[0]) + ',' + f(m[1]) + ' ' + f(b[0]) + ',' + f(b[1]) + '"/><path class="flz" transform="translate(' + f(z[0]) + ' ' + f(z[1]) + ') rotate(' + Math.round(r) + ') scale(1.3)" d="' + FLZ + '"/>';
      } else if (q.length > 1) s += '<path class="weg' + (art ? ' ' + art : '') + '" d="' + kurve(q) + '"/>';
    });
    R.orte.forEach(function (o, i) { var q = Q(o[1], o[2]); s += '<circle class="pkt' + (i ? '' : ' start') + '" cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="' + (i ? 6 : 10) + '"/>'; });
    return '<svg class="ct-mk ct-mk-land" viewBox="-4 -4 408 560" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><g class="land">' + LAGE + '</g>' + s + '</svg>';
  }
  var LAGE = null;
  function lageKarte(p, D) {
    var R = routeVon(p, D), m = String(txt(D, 'karte-meta')).split(',').map(Number);
    if (!R.orte.length || m.length < 6 || !(D.karte || []).length) return '';
    if (!LAGE) LAGE = D.karte.map(function (k) { return '<path d="' + esc(k.d) + '"/>'; }).join('');
    var x = ((R.orte[0][2] - m[0]) * m[2] * m[3]).toFixed(1), y = ((m[1] - R.orte[0][1]) * m[3]).toFixed(1);
    return '<svg viewBox="-4 -4 408 560" aria-hidden="true"><g opacity=".42" fill="#fff" stroke="#fff" stroke-width="3" stroke-linejoin="round">' + LAGE + '</g><circle cx="' + x + '" cy="' + y + '" r="42" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="14"/><circle cx="' + x + '" cy="' + y + '" r="28" fill="#fff"/></svg>';
  }
  function scrollReveal(root) {
    if (matchMedia('(hover:hover)').matches && !/[?&]touch=1/.test(location.search)) return;
    var cs = [].slice.call(root.querySelectorAll('.ks-r .ct-pk')); if (!cs.length) return;
    var an = false;
    function pruefe() { an = false; var mitte = innerHeight / 2; cs.forEach(function (c) { var b = (c.querySelector('.ct-pk-bild') || c).getBoundingClientRect(); c.classList.toggle('ist-aktiv', b.top + b.height / 2 < mitte && b.bottom > 0); }); }
    addEventListener('scroll', function () { if (!an) { an = true; requestAnimationFrame(pruefe); } }, { passive: true });
    addEventListener('resize', pruefe); pruefe();
  }
  function karteV(p, D) {
    var weiter = p.typ === 'TT' ? 'Zur Tagestour' : p.typ === 'RR' ? 'Zur Rundreise' : 'Zum Reisebaustein';
    var tt = p.typ === 'TT', spr = tt && p.betreuung_vor_ort && !/^deutsch/i.test(p.betreuung_vor_ort) ? p.betreuung_vor_ort : '';
    var rv = !D ? '' : tt ? '<span class="ct-reveal"><span class="ct-rv-slogan">' + esc(p.kicker) + '</span></span>'
      : '<span class="ct-reveal"><span class="ct-rv-slogan">' + esc(p.kicker) + '</span><span class="ct-rv-karte">' + miniKarte(p, D) + '</span><span class="ct-rv-fuss">' + esc(p.route) + '<span class="ct-rv-lage">' + (p.typ === 'RR' ? '' : lageKarte(p, D)) + '</span></span></span>';
    return '<a class="ct-pk' + (tt ? ' pk-fest' : '') + '" href="' + esc(p.url) + '"><div class="ct-pk-bild"><img src="' + esc(img(p.bild, 700)) + '" alt="' + esc(p.titel) + '" loading="lazy"><span class="ct-slogan">' + esc(p.kicker) + '<small>' + esc(p.route) + '</small></span>' + rv + '</div><div class="ct-pk-body"><span class="ct-label k-kicker">' + esc(p.kicker) + '</span><span class="ct-label k-orte">' + ico('pin') + '<span>' + esc(p.route) + '</span></span><h3>' + esc(p.titel) + '</h3><div class="ct-tagline">' + esc(p.kicker) + '</div><div class="ct-meta">' + esc(p.dauer) + (p.reisezeit ? ' · ' + esc(p.reisezeit) : '') + ' · ' + (p.preis_ab ? '<b>ab ' + eur(p.preis_ab) + '</b>' : 'Preis auf Anfrage') + '</div>' + (spr ? '<div class="ct-meta ct-pk-sprache">' + ico('sprache') + '<span>Führung ' + esc(spr) + '</span></div>' : '') + '<p>' + esc(p.teaser) + '</p><span class="ct-link ct-weiter">' + weiter + ' <span class="pf">→</span></span></div></a>';
  }
  function karte(p, D) {
    var weiter = p.typ === 'TT' ? 'Zur Tagestour' : p.typ === 'RR' ? 'Zur Rundreise' : 'Zum Reisebaustein';
    return '<a class="ct-pk" href="' + esc(p.url) + '"><img src="' + esc(img(p.typ === 'RR' && p.bild_quer ? p.bild_quer : p.bild, p.typ === 'RR' ? 1100 : 700)) + '" alt="' + esc(p.titel) + '" loading="lazy"><div class="ct-pk-body"><span class="ct-label">' + esc(p.kicker) + '</span><h3>' + esc(p.titel) + '</h3><div class="ct-meta">' + esc(p.dauer) + (p.reisezeit ? ' · ' + esc(p.reisezeit) : '') + ' · ' + (p.preis_ab ? '<b>ab ' + eur(p.preis_ab) + '</b>' : 'Preis auf Anfrage') + '</div>' + (p.typ === 'RR' && p.route ? '<div class="ct-route">' + ico('pin') + '<span>' + esc(p.route) + '</span></div>' : '') + '<p>' + esc(p.teaser) + '</p><span class="ct-link ct-weiter">' + weiter + ' <span class="pf">→</span></span></div></a>';
  }
  C['passt-zu'] = function (el, D) {
    var p = D.P[el.dataset.id]; if (!p) return;
    var l = liste(p.passt_zu).map(function (x) { return D.P[x]; }).filter(Boolean);
    el.innerHTML = '<div class="ct-karten ks-r">' + l.map(function (x) { return karteV(x, D); }).join('') + '</div>'; scrollReveal(el);
  };
  C.karten = function (el, D) {
    var f = {}; String(el.dataset.filter || '').split(';').forEach(function (s) { var kv = s.split('='); if (kv[1]) f[kv[0].trim()] = kv[1].trim(); });
    var ids = f.ids ? f.ids.split('|') : null; delete f.ids;
    var l = (D.produkte || []).filter(function (p) { if (p.sichtbar !== 'ja') return false; if (ids && ids.indexOf(p.id) < 0) return false; for (var k in f) if (p[k] !== f[k]) return false; return true; }).sort(function (a, b) { return ids ? ids.indexOf(a.id) - ids.indexOf(b.id) : a.reihenfolge - b.reihenfolge; });
    var typ = f.typ || (l[0] && l[0].typ);
    var lay = el.dataset.layout || (location.search.match(/[?&]karten=(vier|rr)/) || [])[1] || (typ === 'TT' ? 'vier' : '');
    var V = [['', 'Aktuell'], ['a', 'A · Balken'], ['a1', 'A1 · Balken schmal'], ['a2', 'A2 · Balken dunkel'], ['b', 'B · Verlauf'], ['b1', 'B1 · Verlauf + Orte'], ['b2', 'B2 · Verlauf ohne Orte'], ['r', 'R · Hover mit Routenkarte']];
    var ks = (location.search.match(/[?&]ks=([a-er][12]?)/) || [])[1] || el.dataset.stil || 'r';
    var vor = el.dataset.vorschlaege === 'ja';
    var mitV = (vor || ks) && lay !== 'rr';
    el.innerHTML = (vor && mitV ? '<div class="ct-ks-wahl"><span>Kartenstil:</span>' + V.map(function (v) { return '<button type="button" data-ks="' + v[0] + '"' + (v[0] === ks ? ' class="on"' : '') + '>' + v[1] + '</button>'; }).join('') + '</div>' : '') +
      '<div class="ct-karten' + (el.dataset.spalten ? ' sp' + el.dataset.spalten : '') + (lay ? ' k-' + lay : '') + (mitV && ks ? ' ks-' + ks : '') + '">' + l.map(function (x) { return mitV ? karteV(x, D) : karte(x, D); }).join('') + '</div>'; scrollReveal(el);
    var w = el.querySelector('.ct-ks-wahl');
    if (w) w.addEventListener('click', function (e) {
      var b = e.target.closest('[data-ks]'); if (!b) return;
      var g = el.querySelector('.ct-karten'); g.className = g.className.replace(/\s*ks-[a-er][12]?/g, '') + (b.dataset.ks ? ' ks-' + b.dataset.ks : '');
      [].forEach.call(w.querySelectorAll('button'), function (x) { x.classList.toggle('on', x === b); });
    });
  };
  var RK = {
    anden: 'M33.1 260.1L41.2 250L59 223.2L63.5 209.9L65.6 192L69.2 190.8L72.1 188.5L70.1 186.7L69.3 182.9L70.7 182.5L73.4 176.3L77.1 173.5L78.6 170.8L76.9 169.2L74.6 163.6L82 159.2L79.5 155.3L79.5 148L77.1 147L76.7 143.3L66.5 143.7L64.8 140.4L65 136.6L62.5 134.7L63.1 133.5L60.9 132.2L61.5 131.5L60.7 129.3L64.8 128L63.9 125L66.8 124.6L70.2 125.7L71.3 122.1L70.4 119.5L75.7 105L93.6 108.4L107 98.3L118.1 102.8L139.3 81.6L139.9 77.8L144.2 77.2L148.3 74.6L149.9 78.9L152.5 78.1L153.7 79L156.3 89.6L162.1 95.5L162.6 103L160.4 105.1L161 106.6L160 109.5L160.3 114.3L161.7 116.7L167.3 117.4L167 119.6L169.7 124.8L172 125.6L168 136.9L166.6 138.3L164.7 138.2L164.7 139.6L162.3 142L162.1 143.7L163.7 146.1L162.6 149.9L161.2 151.3L164.2 152.7L166.1 155.1L164.9 155.9L164.4 159.3L162.3 157.7L155.9 164.5L153.3 162.1L150.2 164.9L149.8 167.2L151 169.3L148.1 171.5L147.3 174.7L148.2 177.7L146.2 187.8L140.2 185.7L137.1 186.2L135.9 182.1L133.2 180.8L130.8 183.6L132.4 187.6L122.3 192L117.3 199.3L115.6 199.7L113.4 203.7L112.9 208.3L110.8 211.8L108.3 213.1L106.6 215.5L107.3 216L106.3 215.8L103.1 219.8L104.4 223.1L100.5 226L99.4 224.8L98.1 228.4L94.4 232.4L91.7 237.4L88.3 239.5L85.4 244.2L82 247.2L79.5 248L78.5 247.3L77.4 248.8L75.5 252.7L76.4 255.3L77.9 255.1L77.7 256.7L78.7 256.4L80.4 258.6L75.2 260L69.5 257.9L69.6 251.4L67.4 249.5L65 252.3L63.2 252.2L58.1 254.4L58 260.6L59.5 266.5L56.7 267.3L57.7 273.3L54.9 273.8L52.2 272.9L50.2 273.3L48.5 270.4L48.6 268.1L44.6 265.5L44.5 262.7L38.1 263.6Z',
    karibik: 'M56.9 106.8L59.3 104.9L61 101.3L60.3 96.7L61.1 100.4L63.2 99.7L63.4 100.6L63.1 102.1L61.4 102L61.6 104.3L64.3 104.5L65.6 103.5L65.3 94.7L63.7 91.5L61.4 90.9L62.3 89.1L66.9 87.7L76 80.8L78.1 77.6L78.3 75.6L80.8 72.8L84.9 71.2L90.3 71.2L91.9 67.1L91.1 65.3L89.1 64.8L92.8 58.4L91.5 55.6L93.1 54.9L92.7 53.3L89.2 55.2L91.3 51.8L92.1 52.4L93.1 51.7L92.1 49.4L93.3 47.6L94 48.5L93.2 45.7L98.3 42.3L98.6 40.9L103.2 38.5L108 34.2L115.2 36.8L120 36.5L121.4 35.1L121.1 31.3L124.1 28.4L130.3 30.3L141.2 30.2L154.8 20.5L164 17.3L165.4 16.2L167.5 11.6L166.7 9.2L171.1 8.5L170.8 10.6L171.8 10.5L173.5 9.5L171.6 7.7L174.1 5.7L174.4 7L176.3 5.2L177.1 5.8L177.9 4.8L176.2 4.6L177.3 4L181.4 4.5L187 7.1L189.6 12.8L186.2 15.6L184.7 18.4L172.3 21.5L166 32.8L163.9 32.5L160.6 33.9L156.6 43.2L150.7 52.6L150.8 55.3L149 60.8L150.1 62.5L143.1 72.7L141.4 76.9L139.9 77.8L139.3 81.6L118.1 102.8L107 98.4L93.6 108.4L75.8 105.1L70.5 119.7L66.4 116.6L64.6 112.3L60.6 111.2Z',
    pazifik: 'M14 244.6L17.3 240.5L24.3 241.2L23.6 236.7L21.8 235.7L22 233.4L24.1 233.2L24.3 231.8L22.9 229.4L24.4 225.9L27.5 223.5L29.1 225.6L29.8 223.7L30.6 224L32.9 221.6L33.8 221.6L34.8 224L37 221.5L38.2 222.1L39.1 220L40.7 221L41 219.4L44.2 217L43.4 216.6L44.4 214.3L43.4 214.5L44.3 212.8L45.2 213L47.3 209.7L48.5 209.3L47.7 208L51.8 205.2L51.7 203.3L56 199.5L56.1 196.2L57.3 196.2L57.9 194.5L52.6 194.9L52.1 193.3L54.2 192.7L54.4 190.7L53.6 190L52.5 190.5L51.1 193.4L49.6 191.4L49.6 189.3L50.8 187.9L47.9 188.8L47.7 188.2L48.2 185.3L48.2 186.4L49.5 186.4L49.8 184.5L51.5 182.6L52.6 176.9L52.1 175L53 175.2L50.9 170.9L50.5 159.6L49.5 158.5L47.4 158.3L48 156.3L51.1 156L54 152.1L49 142.4L49.3 140.8L50.4 141.5L51 140.9L52.5 134.8L51 132L49.6 131.7L48.4 133L47.4 129.9L44.4 128.4L45.2 125.6L39.8 119.5L41.4 115L44.4 113.8L43.8 110.3L45.5 110.7L47.5 113.7L51.9 107.4L55.4 105.1L54.1 98.6L52.3 97L51.5 94L49.8 91.9L51.7 88.4L57 93.7L58.5 96.4L60.2 96.8L61 101.3L59.3 104.9L57 106.8L57.9 108.6L60.6 111.2L64.6 112.3L66.4 116.6L70.4 119.5L71.3 122L70.1 125.8L66.7 124.6L64 124.9L64.7 128.2L60.8 129.4L61.6 132.8L62.2 132.4L62.2 133.4L63.3 133.6L62.5 134.7L65.3 136.7L65 140.9L66.8 143.8L76.6 143.3L77.1 147.1L79.6 148L78.9 151.7L79.6 155.4L82.1 159.3L74.6 163.6L76.9 169.2L78.7 170.7L77.1 173.5L73.4 176.3L70.6 182.6L69.3 183L70.1 186.7L72.1 188.4L69.3 190.8L65.7 192.1L63.5 209.9L59 223.2L41.2 250L33.1 260.1L28.8 257.9L26.2 255L23.7 254.6L17.5 248.1L16.6 248.2Z',
    llanos: 'M106.6 215.6L108.2 213.1L110.8 211.8L112.9 208.3L113.4 203.7L115.6 199.5L117.3 199.3L121.8 192.4L132.3 187.7L130.8 183.7L132.6 181.2L135.9 182.1L137.1 186.2L140.1 185.7L146.2 187.6L147.9 176.7L147.2 174.7L148.4 170.8L150.9 169.3L149.7 167.2L150 165.1L153.3 162.1L156 164.4L162.3 157.7L164.5 159.2L164.9 155.9L165.9 154.9L164.2 152.7L161.1 151.3L162.6 149.9L163.7 146.2L162 143.7L162.3 142L164.6 139.6L164.6 138.2L166.6 138.2L168 136.9L172 125.5L177.2 124.3L178.5 125.1L178.9 124.4L183.2 125.3L190.3 125.1L192.1 126.2L196.9 124L200.3 123.6L203.3 124.2L204 125.3L208.5 127.1L213.1 126.2L228.7 145.9L230.5 145.2L231.3 146.3L233.1 146.1L235.6 143.4L245.2 145.1L258.1 142.8L260.9 143.6L264.9 140.9L270 141.8L272 143.1L271.5 144.7L273 147.8L269.3 151.8L269 158.5L263.3 164.3L264.6 169.5L262.8 179.8L264.6 182.6L265 188L267.3 192.3L263.2 195.2L260.2 193.1L259.2 194.4L259.1 193.7L258.1 194.4L258 193.4L253.5 193.5L253.1 195.1L251.4 195.2L252.3 196.4L251.3 196L248.5 198.2L244 198.1L243.5 199.3L241.9 199.3L242.4 200.4L240.3 199.7L237.4 201.2L236.1 200.3L234.7 201.2L234.8 200.2L233.2 200.3L232.8 199.4L231.9 201.1L232.1 199.6L229.6 200.6L228.3 199.4L227.5 200.6L225.5 200.1L225.1 202.6L223.7 202.4L223.1 203.4L222.4 202.2L222.4 203.1L221.2 202.8L220.7 204.1L219.8 203L220.6 205.1L218.4 203.2L219.2 206.1L217.3 205.2L217.6 206.4L216.7 207L215.5 206L212.6 207.5L213.9 208.7L213 209.2L213.6 210.9L211.6 211.1L209.6 213.3L210.6 214.3L208.5 218.7L205.1 220L203 219L202.6 219.8L201.7 218.6L200.4 220.9L200 220.1L196.7 220.1L197.1 219.1L196.5 219.7L195.6 218.4L195.1 219.9L194.8 218.9L192.7 219.3L191.9 217.8L188.2 218.1L186.8 217.1L185.2 218.5L183.4 217.8L178.9 218.7L176.7 217.6L176.5 218.5L171.6 219.5L168.3 217.6L166.8 218.3L167.1 220.4L165.5 219.4L159.9 221.5L158 222.6L158.4 223.7L157 223.4L156.5 224.4L155.6 223.2L154.9 224.4L153.5 223.7L151.5 224.5L150.2 225.9L150.8 226.5L149.8 226.8L150.2 228L147.8 227.5L145.5 228.9L144.1 228.1L143.5 229.3L141.2 229.8L140.9 229L140.6 229.9L135.8 228.6L135.1 229.4L134.7 245.4L129.4 246.2L126.4 245.8L122.1 241.9L116.6 241L115.1 239.6L113 235.8L111.6 225.1L113.6 221.8L113.6 219.5Z',
    amazonas: 'M56.6 267.4L59.5 266.4L58 260.7L57.7 254.8L63.2 252.2L65 252.3L66.9 249.5L69.6 251.4L69.9 258.2L75.2 260L80.3 258.6L78.8 256.7L77.7 256.8L77.9 255L76.5 255.4L75.5 252.7L77.4 248.8L78.4 247.3L79.7 247.9L82 247.2L85.4 244.3L88.3 239.5L91.7 237.4L94.4 232.4L98 228.4L99.4 224.7L100.5 225.9L104.5 223.1L103 220.1L106.6 215.6L113.6 219.6L113.6 221.8L111.6 225.1L113 235.8L115.1 239.6L116.6 241L122.1 241.9L126.4 245.8L129.4 246.2L134.7 245.2L135 229.3L135.9 228.5L138.8 229.4L139.1 228.5L139.6 229.4L142.6 229.4L144.3 228.1L145.8 228.8L145.9 228.1L149.8 227.4L150.7 226.6L150 225.8L150.6 225L152.9 223.7L154.9 224.4L155.6 223.2L156.5 224.2L157 223.4L158.4 223.7L157.9 222.5L165.6 219.3L167.1 220.4L166.8 218.2L168.4 217.6L171.6 219.5L175.6 218.6L176.6 217.5L179.1 218.6L183.4 217.7L185 218.5L186.8 217.1L188.3 218.1L191.9 217.8L192.9 219.2L195.4 218.4L196.2 219.5L196.8 219L200.5 220.8L201.7 219.8L201.6 218.5L205 220L208.5 218.7L210.1 216.4L209.7 214.7L210.6 214.3L209.4 213.5L211.6 210.9L212.3 211.5L212.6 210.3L213.6 210.7L213 209.1L213.8 208.7L212.5 207.5L215.5 205.9L216.7 207L217.6 206.4L217.3 205L219.2 206.1L218.3 203.1L220.4 205.1L219.8 203L220.8 203.9L221.2 202.8L222.3 203L222 202.3L223.2 203L225.2 202.3L225.2 200.2L227.6 200.3L228.2 199.3L229.6 200.5L232.6 199.3L233.4 200.3L233.9 199.7L237.4 201.1L240 200.2L239.8 199L242.1 200.2L241.8 199.2L243.5 199.3L244.1 198.1L249.5 197.8L251.1 196L252.3 196.4L251.4 195.1L253.1 195.1L253.4 193.4L258.1 193.4L258.3 194.4L260.1 193.1L263.1 195.2L267.3 192.4L268.7 197.9L269.6 198.7L271.9 198.5L273.9 204.4L275.7 205.7L276 207.4L274.7 210L273.6 210.1L264.1 219.6L269.9 220.6L270.4 223.2L272 223.2L278.4 230L278.1 233.1L279.1 235.2L280.2 235.5L279.9 238.2L281.8 241.2L285.8 252.7L286 255.8L281.1 256.7L280.9 250.9L278.8 244.3L276.7 241.8L274.7 236.9L271.9 235L265 242.7L262.6 243.9L255.9 238.6L254.3 241.6L256.7 244.5L229.5 243.6L226 242.8L219.6 244.3L219.6 258L230.9 258.1L232.8 259L234.8 263L234 265.9L235.4 267.8L233.2 268.7L229.9 268.2L227.1 266L224.6 268.2L222.3 267.8L220.4 269.2L215.1 270.5L214.8 284.8L218.1 289.5L224.7 293.2L225.4 296.3L224.5 298.7L228.6 304.5L229.6 307.5L217.4 376L212.9 371.1L211.2 367.3L207.9 366.6L205.2 368.5L200.5 366.8L214.5 343.7L214.1 341.4L212.5 342.6L212.7 341.3L212.1 340.7L211.2 341.4L210.8 339.3L208.4 339.2L209.4 338L206.4 338.1L205.9 337L203.6 336.2L203.7 337.3L202.8 337.7L201.3 334.6L197 331.9L195.4 332.3L193.8 331.3L194 333.1L192.1 332.7L191.1 333.1L190.9 334.5L188.7 334.3L187.8 335.1L187.3 334.2L185.4 335.5L184 332.9L183 332.6L183 334.2L182.4 332L178 331.4L177.5 329.7L173.2 333.6L173.4 334.9L170.5 334.1L168.5 337.2L166.5 336.3L163.7 337.6L162.7 336.1L157.5 335.4L156.5 337.2L155.4 335.9L155 336.9L154.2 336.1L150.8 337.6L150.2 334.8L149.2 335.3L148.3 334.6L147.8 335.4L145.2 332.3L147.6 329.5L145.8 323.2L144.1 322L142 323.2L137.1 321L138.7 317.7L137.9 315.6L136 314.1L136.6 313.3L135 310.8L132.1 309.2L131.4 310.2L130.2 309.8L128.5 307.4L126.2 306.8L125.5 305.2L124.7 305.8L120.6 304.1L119.4 301.9L120.5 302L120.8 300.7L118.2 298.4L118.8 297.2L118.1 294.6L117.1 293.1L114.9 292.5L113.2 290L110.7 289.5L108.5 285.6L107.1 286.8L100.1 282.3L98 284.1L91.8 281.6L90.6 279.9L88.6 280.6L85.9 279.8L81.6 274.6L75.1 272L72.4 272.8L72.4 275.7L68.8 276.7L67.1 275.2L64.7 275.1L64.9 276.1L58.2 274.6Z'
  };
  var RK_TEILE = { 'anden': ['anden'], 'llanos-amazonas': ['llanos', 'amazonas'], 'pazifik-karibik': ['pazifik', 'karibik'] };
  var RK_BANNER = {
    'anden': { orte: [['Medellín', 6.25, -75.57, 101.1, 146.2], ['Kaffeezone', 4.642, -75.57, 83.7, 182.0, 'e'], ['Bogotá', 4.711, -74.072, 133.7, 179.9], ['Cali', 3.451, -76.532, 62.0, 208.1, 'e'], ['Tatacoa', 3.233, -75.17, 109.8, 212.5], ['Popayán', 2.444, -76.614, 59.8, 231.0, 'e'], ['San Agustín', 1.884, -76.27, 84.8, 242.9]], namen: [] },
    'llanos-amazonas': { orte: [['Yopal', 5.35, -72.39, 171.7, 165.7], ['Guaviare', 2.57, -72.64, 165.2, 226.6], ['Caño Cristales', 2.264, -73.794, 122.8, 235.3, 'e'], ['Leticia', -4.21, -69.94, 209.8, 378.8, 'e']], namen: [['LLANOS', 197.8, 193.4], ['AMAZONAS', 140.2, 310.8]] },
    'pazifik-karibik': { orte: [['Tayrona', 11.31, -74.05, 119.6, 25.5, 'e'], ['Minca', 11.15, -74.12, 132.6, 41.8], ['Cartagena', 10.39, -75.48, 84.8, 53.8, 'e'], ['Isla Múcura', 9.78, -75.86, 76.1, 67.9, 'e'], ['Mompox', 9.24, -74.43, 126.1, 78.8], ['Bahía Solano', 6.23, -77.4, 59.8, 142.9], ['Nuquí', 5.71, -77.27, 63.0, 161.4]], namen: [['KARIBIK', 215.2, 36.9], ['PAZIFIK', 4.3, 210.8]] }
  };
  var RK_GRUND = { 'anden': '#3f4f37', 'llanos-amazonas': '#2f3f2a', 'pazifik-karibik': '#284f5a' };
  function rkPunkt(la, lo) { return [92.0 + (lo + 75.57) * 22.33, 141.8 + (6.25 - la) * 22.33]; }
  function rkReg(k) { for (var r in RK_TEILE) if (RK_TEILE[r].indexOf(k) > -1) return r; return ''; }
  function rkSvg(an) {
    var teile = RK_TEILE[an] || [], B = RK_BANNER[an] || { orte: [], namen: [] }, mid = 'ctrkm-' + an;
    var alle = Object.keys(RK).map(function (k) { return '<path d="' + RK[k] + '"/>'; }).join('');
    var h = '<defs><mask id="' + mid + '" maskUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="420"><rect x="-20" y="-20" width="340" height="420" fill="#fff"/><g fill="#000" stroke="#000" stroke-width=".6" stroke-linejoin="round">' + alle + '<\/g><\/mask><\/defs>';
    h += '<g class="rk-andere">' + Object.keys(RK).filter(function (k) { return teile.indexOf(k) < 0; }).map(function (k) { return '<path d="' + RK[k] + '"/>'; }).join('') + '<\/g>';
    h += '<g class="rk-an">' + teile.map(function (k) { return '<path d="' + RK[k] + '"/>'; }).join('') + '<\/g>';
    h += '<g class="rk-umriss" mask="url(#' + mid + ')">' + alle + '<\/g>';
    h += B.namen.map(function (n) { return '<text class="rk-nat" x="' + n[1] + '" y="' + n[2] + '">' + n[0] + '<\/text>'; }).join('');
    h += B.orte.map(function (o) {
      var q = rkPunkt(o[1], o[2]);
      return '<circle cx="' + q[0].toFixed(1) + '" cy="' + q[1].toFixed(1) + '" r="2.4"/><text x="' + o[3] + '" y="' + o[4] + '"' + (o[5] ? ' text-anchor="end"' : '') + '>' + esc(o[0]) + '<\/text>';
    }).join('');
    return '<svg class="ct-rk-svg" viewBox="0 0 300 380" aria-hidden="true">' + h + '<\/svg>';
  }
  function rkCss() {
    if (document.getElementById('ct-rk-css')) return;
    var s = document.createElement('style');
    s.id = 'ct-rk-css';
    s.textContent = [
      '.ct-rk-c{position:relative;display:flex;flex-direction:column;container-type:inline-size;border-radius:10px;overflow:hidden;isolation:isolate;box-shadow:0 7px 9px -6px rgba(30,30,22,.5),0 6px 24px rgba(58,58,51,.08),0 1px 3px rgba(58,58,51,.04);color:#fff!important;text-decoration:none!important;text-align:center;font-family:Inter,sans-serif}',
      '.ct-rk-c>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:blur(3px) saturate(.75) brightness(.92);transform:scale(1.06)}',
      '.ct-rk-c:hover .ct-rk-ckarte{transform:scale(1.06)}',
      '.ct-rk-c:before{content:"";position:absolute;inset:0;z-index:1;background:rgba(14,20,16,.46)}',
      '.ct-rk-cin{position:relative;z-index:2;flex:1 1 auto;width:100%;display:flex;flex-direction:column;align-items:center;min-height:177.8cqw;box-sizing:border-box;padding:15.5cqw 6.7cqw 5cqw}',
      '.ct-rk-ckopf{display:flex;flex-direction:column;align-items:center;gap:3.3cqw;text-shadow:0 1px 8px rgba(0,0,0,.35)}',
      '.ct .ct-rk-c h3{color:#fafafa!important;font-family:Inter,sans-serif!important;font-size:8.9cqw!important;font-weight:300!important;letter-spacing:.08em!important;line-height:1.08!important;text-transform:uppercase!important;margin:0!important}',
      '.ct-rk-ckopf i{display:block;width:10cqw;height:1px;background:rgba(255,255,255,.8)}',
      '.ct .ct-rk-c p{font-size:max(13px,3.75cqw);font-weight:400;letter-spacing:.01em;line-height:1.5;margin:0;color:#fafafa}',
      '.ct-rk-ckarte{display:block;width:76.7cqw;margin:5cqw auto 2cqw;transition:transform 1.2s cubic-bezier(.22,.61,.36,1)}',
      '.ct-rk-svg{display:block;width:100%;height:auto;overflow:visible}',
      '.ct-rk-svg .rk-andere path{fill:none;stroke:rgba(255,255,255,.25);stroke-width:.6;stroke-dasharray:2 3}',
      '.ct-rk-svg .rk-an path{fill:rgba(218,228,228,.5);stroke:rgba(255,255,255,.6);stroke-width:.8;stroke-linejoin:round}',
      '.ct-rk-svg .rk-umriss path{fill:none;stroke:rgba(255,255,255,.78);stroke-width:2.9;stroke-linejoin:round}',
      '.ct-rk-svg circle{fill:#fff}',
      '.ct-rk-svg text{font-family:Inter,sans-serif;font-size:12.2px;font-weight:400;letter-spacing:.02em;fill:rgba(255,255,255,.88)}',
      '.ct-rk-svg text.rk-nat{font-size:12px;font-weight:300;letter-spacing:.16em;fill:rgba(255,255,255,.72)}',
      '.ct-rk-c small{margin-top:auto;display:flex;align-items:center;justify-content:center;gap:8px;min-height:44px;font-size:max(10.5px,3.05cqw);font-weight:600;letter-spacing:.24em;text-transform:uppercase;text-shadow:0 1px 6px rgba(0,0,0,.5)}',
      '.ct-rk-c small svg{width:18px;height:10px;flex:none;transition:transform .4s ease}.ct-rk-c:hover small svg{transform:translateX(4px)}'
    ].join('');
    document.head.appendChild(s);
  }

  C.regionen = function (el, D) {
    var typ = el.dataset.typ || 'RB';
    var l = (D.regionen || []).filter(function (r) { return r.typ === typ; }).sort(function (a, b) { return a.reihenfolge - b.reihenfolge; });
    var titel = function (n) { n = esc(n); return n.indexOf(' &amp; ') > -1 ? n.replace(' &amp; ', ' &amp;<br>') : n.replace(' ', '<br>'); };
    var pfeil = '<svg aria-hidden="true" viewBox="0 0 18 10" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M1 5h15M12 1l4 4-4 4"/><\/svg>';
    rkCss();
    el.innerHTML = '<div class="ct-regionen rk-c">' + l.map(function (r) {
      return '<a class="ct-rk-c" href="' + esc(r.url) + '" style="background:' + (RK_GRUND[r.id] || '#3f4f37') + '"><img src="' + esc(r.banner_bild || img(r.bild, 900)) + '" alt="" loading="lazy"><span class="ct-rk-cin"><span class="ct-rk-ckopf"><h3>' + titel(r.name) + '<\/h3><i><\/i><p>' + esc(r.beschreibung || r.kurztext) + '<\/p><\/span><span class="ct-rk-ckarte">' + rkSvg(r.id) + '<\/span><small>Reisebausteine ansehen' + pfeil + '<\/small><\/span><\/a>';
    }).join('') + '<\/div>';
  };

  function rkInKarte(d, m) {
    return String(d).replace(/(-?\d+(?:\.\d+)?)[ ,]+(-?\d+(?:\.\d+)?)/g, function (_, X, Y) {
      var lo = (+X - 92) / 22.33 - 75.57, la = 6.25 - (+Y - 141.8) / 22.33;
      return ((lo - m[0]) * m[2] * m[3]).toFixed(1) + ' ' + ((m[1] - la) * m[3]).toFixed(1);
    });
  }
  C.regionskarte = function (el, D) {
    var m = String(txt(D, 'karte-meta')).split(',').map(Number); if (m.length < 6 || !(D.karte || []).length) return;
    var reg = el.dataset.region, W = m[4], H = m[5];
    var pp = function (la, lo) { return [(lo - m[0]) * m[2] * m[3], (m[1] - la) * m[3]]; };
    var land = el.dataset.ansicht === 'land';
    var teile = RK_TEILE[reg] || [], rkd = {};
    for (var rt in RK) rkd[rt] = rkInKarte(RK[rt], m);
    var alle = teile.length ? Object.keys(RK).map(function (t) { return '<path d="' + rkd[t] + '"' + (teile.indexOf(t) > -1 ? ' class="an"' : '') + '/>'; }).join('')
      : D.karte.map(function (k) { return '<path d="' + esc(k.d) + '"' + (k.region === reg ? ' class="an"' : '') + '/>'; }).join('');
    var regPfade = teile.map(function (t) { return rkd[t]; }).join(' ');
    var punkte = function (cb) { if (teile.length) { var n = regPfade.match(/-?\d+(\.\d+)?/g) || []; for (var i = 0; i + 1 < n.length; i += 2) cb(+n[i], +n[i + 1]); } else D.karte.forEach(function (k) { if (k.region !== reg) return; var n = String(k.d).match(/-?\d+(\.\d+)?/g) || []; for (var i = 0; i + 1 < n.length; i += 2) cb(+n[i], +n[i + 1]); }); };
    var vb = [-4, -4, W + 8, H + 8], pfade = alle, mini = '';
    if (!land) {
      var x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
      punkte(function (x, y) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; });
      if (x1 > x0) {
        var bw = x1 - x0, bh = y1 - y0, pd = Math.max(bw, bh) * 0.04, mw = bw * 0.30, mh = mw * H / W;
        var xt = 1e9;
        punkte(function (x, y) { if (y < y0 - pd + mh + pd && x < xt) xt = x; });
        var ext = Math.max(0, x0 - pd + mw + pd * 2 - xt);
        vb = [x0 - pd - ext, y0 - pd, bw + 2 * pd + ext, bh + 2 * pd];
        pfade = teile.length ? '<defs><clipPath id="rkc-' + esc(reg) + '"><path d="' + regPfade + '"/></clipPath></defs><path class="zoom" d="' + regPfade + '"/><g class="zgrenz" clip-path="url(#rkc-' + esc(reg) + ')">' + D.karte.map(function (k) { return '<path d="' + esc(k.d) + '"/>'; }).join('') + '</g>'
          : D.karte.filter(function (k) { return k.region === reg; }).map(function (k) { return '<path class="zoom" d="' + esc(k.d) + '"/>'; }).join('');
        mini = '<g class="mini" transform="translate(' + vb[0].toFixed(1) + ' ' + vb[1].toFixed(1) + ') scale(' + (mw / W).toFixed(4) + ')">' + alle + '</g>';
      }
    }
    var s = vb[2] / 380;
    var orte = (D.orte || []).filter(function (o) { return o.region === reg; }).map(function (o) {
      var p = pp(+o.lat, +o.lon), li = o.beschriftung === 'links', art = o.art || 'stadt', gr = art === 'ort' ? 12.5 : 13;
      return (art === 'park' ? '' : '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="' + (3 * s).toFixed(2) + '"/>') +
        '<text class="' + art + '" x="' + (p[0] + (art === 'park' ? 0 : (li ? -7 : 7) * s)).toFixed(1) + '" y="' + (p[1] + 4.3 * s).toFixed(1) + '"' + (art === 'park' ? ' text-anchor="middle"' : li ? ' text-anchor="end"' : '') + ' style="font-size:' + (gr * s).toFixed(2) + 'px">' + esc(o.name) + '</text>';
    }).join('');
    var NR = { anden: [['KARIBIK', 9.15, -74.2], ['PAZIFIK', 5.0, -77.55], ['LLANOS', 3.7, -72.45], ['AMAZONAS', 0.85, -74.6]] };
    var nr = land ? '' : (NR[reg] || []).map(function (r) { var p = pp(r[1], r[2]); return '<text class="nr" x="' + p[0].toFixed(1) + '" y="' + p[1].toFixed(1) + '" text-anchor="middle" style="font-size:' + (10.5 * s).toFixed(2) + 'px;letter-spacing:' + (2.1 * s).toFixed(2) + 'px">' + r[0] + '</text>'; }).join('');
    el.innerHTML = '<svg class="ct-rkarte' + (land ? '' : ' ct-rzoom') + '" viewBox="' + vb.map(function (v) { return v.toFixed(1); }).join(' ') + '" role="img" aria-label="Karte: ' + esc((D.R[reg] || {}).name || '') + ' in Kolumbien" style="stroke-width:' + (land ? 1 : 1.2 * s).toFixed(2) + '">' + mini + pfade + nr + orte + '</svg>';
  };
  C['regionen-chips'] = function (el, D) {
    var typ = el.dataset.typ || 'RB', akt = el.dataset.aktiv;
    var l = (D.regionen || []).filter(function (r) { return r.typ === typ && (typ !== 'UK' || (D.unterkuenfte || []).some(function (u) { return u.uk_region === r.id; })); }).sort(function (a, b) { return a.reihenfolge - b.reihenfolge; });
    el.innerHTML = '<div class="ct-chips">' + l.map(function (r) { return r.id === akt ? '<span class="ct-chip-r an">' + esc(r.name) + '</span>' : '<a class="ct-chip-r" href="' + esc(r.url || (el.dataset.basis || '') + '#' + r.id) + '">' + esc(r.name) + '</a>'; }).join('') + '</div>';
  };
  function ctaText(el, D, n) {
    var q = el.dataset.id ? el : document.querySelector('[data-ct][data-id]');
    var p = q ? D.P[q.dataset.id] : null;
    var t = (p && txt(D, 'cta-' + p.typ)) || 'Erzählt uns von Euren Reisewünschen.';
    return t + ' ' + (txt(D, 'antwortzeit') || n + ' meldet sich persönlich') + '.';
  }
  function ctaInhalt(el, D, n) {
    var q = el.dataset.id ? el : document.querySelector('[data-ct][data-id]');
    var p = (q && D.P[q.dataset.id]) || {};
    var v2 = (el.dataset.cta === '2' || /cta=2/.test(location.search)) && p.schluss_titel;
    if (v2) return '<div><h2>' + esc(p.schluss_titel) + '</h2>' + (p.schluss_text ? '<p class="ct-schluss">' + esc(p.schluss_text) + '</p>' : '') + '<p style="margin:0">' + esc((el.dataset.titel ? el.dataset.titel + ' ' : '') + (el.dataset.text || ctaText(el, D, n))) + '</p></div>';
    return '<div><h2>' + esc(el.dataset.titel || 'Lust auf diese Reise?') + '</h2><p style="margin:0">' + esc(el.dataset.text || ctaText(el, D, n)) + '</p></div>';
  }
  C.abschluss = function (el, D) {
    var n = txt(D, 'ansprechpartner-name', 'titel') || 'André';
    var mm = location.search.match(/cta=(\w+)/), modus = (mm && mm[1]) || el.dataset.cta || 'kombi';
    var q = el.dataset.id ? el : document.querySelector('[data-ct][data-id]'), p = (q && D.P[q.dataset.id]) || {};
    if ((p.cta_frage || el.dataset.frage) && modus === 'kombi') {
      var kurz = el.dataset.text || txt(D, 'cta-' + p.typ + '-kurz');
      el.innerHTML = '<div class="ct-cta-ruhig ct-cta-ende"><div><p class="ct-cta-frage">' + esc(el.dataset.frage || p.cta_frage) + '</p>' + (kurz ? '<p>' + esc(kurz) + '</p>' : '') + '</div><div class="ct-cta-rechts"><a class="ct-btn ct-btn-p" href="' + esc(txt(D, 'anfrage-url') + (el.dataset.reise ? '?reise=' + encodeURIComponent(el.dataset.reise) : '')) + '">' + esc(el.dataset.button || 'Jetzt anfragen') + '</a></div></div>';
      return;
    }
    if (p.schluss_titel && modus === 'kurz') {
      el.innerHTML = '<div class="ct-cta-ruhig ct-cta-ende"><div><h2>' + esc(p.schluss_titel) + '</h2>' + (p.schluss_text ? '<p class="ct-cta-unter" style="margin:0!important">' + esc(p.schluss_text) + '</p>' : '') + '</div><div class="ct-cta-rechts"><a class="ct-btn ct-btn-p" href="' + esc(txt(D, 'anfrage-url') + (el.dataset.reise ? '?reise=' + encodeURIComponent(el.dataset.reise) : '')) + '">' + esc(el.dataset.button || 'Jetzt anfragen') + '</a></div></div>';
      return;
    }
    if (p.schluss_titel && (modus === 'ruhig' || modus === 'bild')) {
      var url = txt(D, 'anfrage-url') + (el.dataset.reise ? '?reise=' + encodeURIComponent(el.dataset.reise) : '');
      var btn = '<a class="ct-btn ct-btn-p" href="' + esc(url) + '">' + esc(el.dataset.button || 'Jetzt anfragen') + '</a>';
      var lust = el.dataset.titel ? el.dataset.titel + ' ' : '';
      var basis = txt(D, 'cta-' + p.typ) || 'Erzählt uns von Euren Reisewünschen.';
      if (modus === 'ruhig') {
        el.innerHTML = '<div class="ct-cta-ruhig ct-cta-ende"><div><h2>' + esc(p.schluss_titel) + '</h2>' + (p.schluss_text ? '<p class="ct-cta-unter">' + esc(p.schluss_text) + '</p>' : '') + '<p>' + esc(lust + basis) + '</p></div><div class="ct-cta-rechts">' + btn + '<span class="ct-klein">' + esc(txt(D, 'antwortzeit')) + '</span></div></div>';
      } else {
        var rb = document.querySelector('[data-ct="bildraster"]'), bild = el.dataset.bild || (rb ? liste(rb.dataset.bilder)[2] : '') || p.bild;
        el.innerHTML = '<div class="ct-cta-bild ct-cta-ende"><img src="' + esc(img(bild, 1600)) + '" alt="" loading="lazy"><div class="ct-cta-bild-inhalt"><h2>' + esc(p.schluss_titel) + '</h2>' + (p.schluss_text ? '<p>' + esc(p.schluss_text) + '</p>' : '') + btn + '<small>' + esc(lust + txt(D, 'antwortzeit')) + '</small></div></div>';
      }
      return;
    }
    el.innerHTML = '<div class="ct-abschluss">' + person(D) + ctaInhalt(el, D, n) + '<a class="ct-btn ct-btn-p" href="' + esc(txt(D, 'anfrage-url') + (el.dataset.reise ? '?reise=' + encodeURIComponent(el.dataset.reise) : '')) + '">' + esc(el.dataset.button || 'Jetzt anfragen') + '</a></div>';
  };

  C['anfrage-leiste'] = function (el, D) {
    el.innerHTML = ''; el.style.display = 'none';
    var bar = document.createElement('div'); bar.className = 'ct ct-leiste'; bar.setAttribute('aria-hidden', 'true');
    bar.innerHTML = '<div class="ct-l-txt"><b>' + esc(C._leisteTitel || '') + '</b>' + esc(C._leistePreis || '') + '</div><a class="ct-btn ct-btn-p" tabindex="-1" href="' + esc(C._leisteUrl || txt(D, 'anfrage-url')) + '">Anfragen</a>';
    document.body.appendChild(bar);
    var box = document.querySelector('.ct-preisbox .ct-btn'), ende = document.querySelector('.ct-abschluss, .ct-cta-ende');
    if (!box) return;
    var wartet = false, stand = null;
    var pruefe = function () {
      wartet = false;
      var b = box.getBoundingClientRect(), a = ende && ende.getBoundingClientRect();
      var z = b.bottom <= 0 && !(a && a.top < window.innerHeight && a.bottom > 0);
      if (z === stand) return; stand = z;
      bar.classList.toggle('zeigen', z); bar.setAttribute('aria-hidden', String(!z)); bar.querySelector('a').tabIndex = z ? 0 : -1;
      var h = document.querySelector('.ct-hoch'); if (h) h.classList.toggle('hoch', z);
    };
    var melde = function () { if (!wartet) { wartet = true; requestAnimationFrame(pruefe); } };
    window.addEventListener('scroll', melde, { passive: true }); window.addEventListener('resize', melde); window.addEventListener('pageshow', melde); melde();
  };

  function istEditor() { return !!document.querySelector('.cc-m-all') || /cmsEdit=1/.test(location.search); }
  C.akkordeon = function (el) {
    if (istEditor()) { el.innerHTML = '<div class="ct-akk-hinweis">Akkordeon: Die folgenden Überschriften „Klein“ und Textfelder erscheinen auf der Website aufklappbar.</div>'; return; }
    var mod = el.closest('.j-module'); if (!mod) return;
    var akk = document.createElement('div'); akk.className = 'ct-akk';
    var cur = null, n = mod.nextElementSibling, weg = [];
    while (n && n.classList) {
      var h = n.classList.contains('j-header') ? n.querySelector('h1,h2,h3') : null;
      if (h && h.tagName !== 'H3') break;
      if (h) {
        cur = document.createElement('details');
        cur.innerHTML = '<summary></summary><div class="ct-akk-inhalt"></div>';
        cur.firstChild.textContent = h.textContent.trim();
        akk.appendChild(cur);
      } else if (cur && n.classList.contains('j-text')) {
        while (n.firstChild) cur.lastChild.appendChild(n.firstChild);
      } else if (n.classList.contains('j-htmlCode') && n.querySelector('a.switch')) {
        [].forEach.call(n.querySelectorAll('a.switch'), function (s) {
          var c = s.nextElementSibling; if (!c || !c.classList.contains('content')) return;
          var d = document.createElement('details');
          d.innerHTML = '<summary></summary><div class="ct-akk-inhalt"></div>';
          d.firstChild.textContent = s.textContent.trim();
          while (c.firstChild) d.lastChild.appendChild(c.firstChild);
          akk.appendChild(d);
        });
        cur = null;
      } else if (n.classList.contains('j-hr') || n.classList.contains('j-spacing')) {
      } else break;
      weg.push(n); n = n.nextElementSibling;
    }
    weg.forEach(function (m) { m.style.display = 'none'; });
    el.innerHTML = ''; el.appendChild(akk);
  };

  function kopfHoehe() {
    var k = document.querySelector('.jtpl-header, #jtpl-header, header');
    if (!k) return 0; var s = getComputedStyle(k);
    if (s.position !== 'fixed' && s.position !== 'sticky') return 0;
    var r = k.getBoundingClientRect(); return r.bottom > 0 && r.top <= 0 ? Math.round(r.bottom) : 0;
  }
  function kopfMerken() { document.documentElement.style.setProperty('--ct-kopf', kopfHoehe() + 'px'); }
  function tageVon(D, id) { return (D.tage || []).filter(function (t) { return t.produkt_id === id; }); }
  C.sprungnavi = function (el) {
    if (istEditor()) { el.innerHTML = '<div class="ct-akk-hinweis">Sprungnavigation: verlinkt auf der Website die Überschriften ' + esc(el.dataset.ziele || '(alle H2 darunter)') + '.</div>'; return; }
    var mod = el.closest('.j-module') || el;
    var hs = [].slice.call(document.querySelectorAll(el.dataset.ziele ? '.j-header h2, .j-header h3' : '.j-header h2')).filter(function (h) { return mod.compareDocumentPosition(h) & 4 && !h.closest('.j-hgrid'); });
    var ziele = [];
    if (mod.nextElementSibling) ziele.push({ t: el.dataset.erster || 'Überblick', z: mod.nextElementSibling });
    if (el.dataset.ziele) liste(el.dataset.ziele).forEach(function (x) {
      var kv = x.split('='), lang = (kv[1] || kv[0]).trim().toLowerCase();
      var h = hs.filter(function (h) { return h.textContent.trim().toLowerCase() === lang; })[0];
      if (h) ziele.push({ t: kv[0].trim(), z: h.closest('.j-module') || h });
    });
    else hs.forEach(function (h) { ziele.push({ t: h.textContent.trim(), z: h.closest('.j-module') || h }); });
    el.innerHTML = '<nav class="ct-sprung" aria-label="Auf dieser Seite">' + ziele.map(function (z, i) { return '<a href="#ct-ziel-' + i + '" data-i="' + i + '">' + esc(z.t) + '</a>'; }).join('') + '</nav>';
    ziele.forEach(function (z, i) { if (!z.z.id) z.z.id = 'ct-ziel-' + i; z.a = el.querySelectorAll('a')[i]; z.a.setAttribute('href', '#' + z.z.id); });
    var nav = el.querySelector('.ct-sprung'); document.body.classList.add('ct-hat-sprung');
    function versatz() { return kopfHoehe() + nav.offsetHeight + 12; }
    function setze() {
      var k = kopfHoehe(); document.documentElement.style.setProperty('--ct-kopf', k + 'px'); document.documentElement.style.setProperty('--ct-sprung-h', nav.offsetHeight + 'px');
      nav.classList.toggle('klebt', Math.abs(nav.getBoundingClientRect().top - k) < 2 && scrollY > 200);
      var an = -1, grenze = versatz() + 40; ziele.forEach(function (z, i) { if (z.z.getBoundingClientRect().top <= grenze) an = i; });
      ziele.forEach(function (z, i) { z.a.classList.toggle('an', i === an); });
      var a = ziele[an] && ziele[an].a; if (a && nav.scrollWidth > nav.clientWidth) { var l = a.offsetLeft - nav.offsetLeft; if (l < nav.scrollLeft || l + a.offsetWidth > nav.scrollLeft + nav.clientWidth) nav.scrollLeft = l - 16; }
    }
    nav.addEventListener('click', function (e) {
      var a = e.target.closest('a'); if (!a) return; e.preventDefault();
      var z = ziele[+a.dataset.i]; window.scrollTo({ top: z.z.getBoundingClientRect().top + scrollY - versatz(), behavior: 'smooth' });
      if (history.replaceState) history.replaceState(null, '', '#' + z.z.id);
    });
    var laeuft = false; addEventListener('scroll', function () { if (!laeuft) { laeuft = true; requestAnimationFrame(function () { laeuft = false; setze(); }); } }, { passive: true });
    addEventListener('resize', setze); setze(); setTimeout(setze, 600);
  };
  C.etappen = function (el, D) {
    var id = el.dataset.id, p = D.P[id]; if (!p) return;
    var st = (D.stationen || []).filter(function (s) { return s.produkt_id === id; }).sort(function (a, b) { return a.reihenfolge - b.reihenfolge; });
    if (!st.length) return;
    var tage = tageVon(D, id), summe = 0;
    var seg = st.map(function (s) {
      var n = +s.naechte || 1; summe += n;
      var t = tage.filter(function (x) { return x.etappe === s.ort; }).map(function (x) { return +x.tag; });
      var spanne = t.length ? (t[0] === t[t.length - 1] ? 'Tag ' + t[0] : 'Tag ' + t[0] + '–' + t[t.length - 1]) : (s.hinweis || '');
      return '<button type="button" class="ct-etl-seg" style="--n:' + n + '" data-ort="' + esc(s.ort) + '" aria-label="' + esc(s.ort + ', ' + n + (n == 1 ? ' Nacht' : ' Nächte') + ', ' + spanne + ', im Reiseverlauf zeigen') + '"><i></i><b>' + esc(s.ort) + '</b><small><span class="lang">' + n + (n == 1 ? ' Nacht' : ' Nächte') + ' · </span><span class="kurz">' + n + ' N.</span><span class="sp">' + esc(spanne) + '</span></small></button>';
    });
    el.innerHTML = '<div class="ct-etl"><span class="ct-label">' + esc(el.dataset.titel || 'Eure Route in Etappen') + '</span><div class="ct-etl-reihe">' + seg.join('') + '</div>' + (el.dataset.fuss !== 'nein' ? '<p class="ct-etl-fuss">' + (tage.length || parseInt(p.dauer, 10) || '') + ' Tage · ' + summe + ' Nächte · ' + st.length + ' Etappen. Jede Etappe lässt sich verlängern, kürzen oder tauschen.</p>' : '') + '</div>';
    el.addEventListener('click', function (e) {
      var b = e.target.closest('.ct-etl-seg'); if (!b) return;
      var rv = document.querySelector('[data-ct="reiseverlauf"]'); if (!rv) return;
      var chip = [].filter.call(rv.querySelectorAll('.ct-etappen button'), function (c) { return c.textContent.indexOf(b.dataset.ort) === 0; })[0];
      var ziel = (rv.closest('.j-module') || rv).previousElementSibling || rv, sp = document.querySelector('.ct-sprung');
      window.scrollTo({ top: ziel.getBoundingClientRect().top + scrollY - kopfHoehe() - (sp ? sp.offsetHeight : 0) - 12, behavior: 'smooth' });
      if (chip) setTimeout(function () { chip.click(); }, 450);
    });
  };
  C.bausteine = function (el, D) {
    var p = D.P[el.dataset.id] || {};
    var l = liste(el.dataset.ids || p.bausteine).map(function (x) { var kv = x.split(':'); return { p: D.P[kv[0].trim()], h: (kv[1] || '').trim() }; }).filter(function (x) { return x.p; });
    if (!l.length) return;
    el.innerHTML = '<div class="ct-karten ks-r k-vier ct-bausteine">' + l.map(function (x, i) { return '<div><p class="ct-bs-etappe"><b>Etappe ' + (i + 1) + '</b>' + (x.h ? ' · ' + esc(x.h) : '') + '</p>' + karteV(x.p, D) + '</div>'; }).join('') + '</div>';
    scrollReveal(el);
  };

  function sterne(k, gross) {
    var n = (String(k).match(/\*/g) || []).length; if (!n) return '';
    var s = '<svg class="ct-st" viewBox="0 0 24 24" aria-hidden="true">' + ICONS.stern + '</svg>';
    return '<span class="ct-sterne' + (gross ? ' gross' : '') + '" role="img" aria-label="' + n + (n === 1 ? ' Stern' : ' Sterne') + (/\+/.test(k) ? ' plus' : '') + '">' + new Array(n + 1).join(s) + (/\+/.test(k) ? '<b>+</b>' : '') + '</span>';
  }
  function ukLink(u) { return u.seite || u.url || ''; }
  function ukKarte(u) {
    return '<a class="ct-pk ct-ukk" href="' + esc(ukLink(u)) + '"><div class="ct-pk-bild">' + (u.bild ? '<img src="' + esc(img(u.bild, 700)) + '" alt="' + esc(u.name) + '" loading="lazy">' : '<span class="ct-ukk-leer">' + ico('haus') + '</span>') + '</div><div class="ct-pk-body"><span class="ct-label">' + esc(u.ort) + '</span><h3>' + esc(u.name) + '</h3>' + sterne(u.kategorie) + '<p>' + esc(u.kurz) + '</p><span class="ct-link ct-weiter">Zur Unterkunft <span class="pf">→</span></span></div></a>';
  }
  C['uk-karten'] = function (el, D) {
    var reg = el.dataset.region, ohne = liste(el.dataset.ohne);
    var R = (D.regionen || []).filter(function (r) { return r.typ === 'UK'; }).sort(function (a, b) { return a.reihenfolge - b.reihenfolge; });
    var l = (D.unterkuenfte || []).filter(function (u) { return u.name && ohne.indexOf(u.id) < 0 && (!reg || u.uk_region === reg); });
    var raster = function (x) { return '<div class="ct-karten ks-r k-vier">' + x.map(ukKarte).join('') + '</div>'; };
    var h = '';
    if (reg) {
      var orte = []; l.forEach(function (u) { if (orte.indexOf(u.ort) < 0) orte.push(u.ort); });
      h = orte.map(function (o) { return '<div class="ct-ukg"><h3 class="ct-ukg-ort">' + esc(o) + '</h3>' + raster(l.filter(function (u) { return u.ort === o; })) + '</div>'; }).join('');
    } else {
      var gr = R.map(function (r) { return { r: r, u: l.filter(function (u) { return u.uk_region === r.id; }) }; });
      var rest = l.filter(function (u) { return !R.some(function (r) { return r.id === u.uk_region; }); });
      if (rest.length) gr.push({ r: { id: 'uk-weitere', name: 'Weitere Unterkünfte' }, u: rest });
      h = gr.filter(function (g) { return g.u.length; }).map(function (g) {
        return '<section class="ct-ukg" id="' + esc(g.r.id) + '"><div class="ct-ukg-kopf"><h2>' + esc(g.r.name) + '</h2>' + (g.r.kurztext ? '<p>' + esc(g.r.kurztext) + '</p>' : '') + '</div>' + raster(g.u) + (g.r.url ? '<a class="ct-link ct-ukg-mehr" href="' + esc(g.r.url) + '">Zur Region ' + esc(g.r.name) + ' <span class="pf">→</span></a>' : '') + '</section>';
      }).join('');
    }
    el.innerHTML = h;
  };
  C['uk-eckdaten'] = function (el, D) {
    var u = D.U[el.dataset.id]; if (!u) return; var r = D.R[u.uk_region];
    el.innerHTML = '<div class="ct-eckdaten ct-uk-eck">' + (u.kategorie ? '<span class="ct-chip">' + sterne(u.kategorie, true) + '</span>' : '') + '<span class="ct-chip">' + ico('pin') + esc(u.ort) + (r ? ' · ' + esc(r.name) : '') + '</span></div>';
  };
  var AUSSTATTUNG = {
    fruehstueck: ['tasse', 'Frühstück (inklusive)'], mahlzeiten: ['restaurant', '3 tägl. Mahlzeiten (inklusive)'], wlan: ['wlan', 'WLAN (inklusive)'],
    tv: ['tv', 'Zimmer mit TV'], minibar: ['kuehlschrank', 'Mini-Bar/Kühlschrank'], safe: ['safe', 'Zimmer-Safe'], klima: ['klima', 'Klimaanlage'],
    kaffee: ['tasse', 'Kaffeemaschine'], schreibtisch: ['schreibtisch', 'Schreibtisch'], balkon: ['balkon', 'Balkon'], terrasse: ['sonne', 'Terrasse'],
    garten: ['garten', 'Garten'], restaurant: ['restaurant', 'Restaurant im Hotel'], bar: ['bar', 'Bar'], pool: ['pool', 'Pool'], jacuzzi: ['pool', 'Jacuzzi'],
    strand: ['strand', 'Hoteleigener Strand'], liegen: ['sonne', 'Sonnenliegen'], schnorchel: ['tauchen', 'Schnorchel'], tauchen: ['tauchen', 'Tauchschule'],
    kajak: ['kajak', 'Kajaks'], sup: ['kajak', 'Paddleboards'], tennis: ['tennis', 'Tennisplatz'], fahrrad: ['fahrrad', 'Fahrradverleih'],
    spa: ['spa', 'Spa'], sauna: ['spa', 'Sauna'], parken: ['parken', 'Parkplatz']
  };
  function ausstattung(u) {
    return liste(u.ausstattung).map(function (x) {
      var i = x.indexOf(':'), k = (i < 0 ? x : x.slice(0, i)).trim(), a = AUSSTATTUNG[k];
      if (!a) return { k: '', ico: 'haken', t: x.trim() };
      return { k: k, ico: a[0], t: (i < 0 ? '' : x.slice(i + 1)).trim() || a[1] };
    });
  }
  C['uk-info'] = function (el, D) {
    var u = D.U[el.dataset.id]; if (!u) return; var r = D.R[u.uk_region];
    var f = ausstattung(u).filter(function (a) { return a.k === 'fruehstueck'; })[0];
    var z = [['pin', 'Lage', esc(u.ort) + (r ? ', ' + esc(r.name) : '')]];
    if (u.lage) z.push(['haus', 'Umgebung', esc(u.lage)]);
    if (f) z.push(['tasse', 'Verpflegung', esc(f.t)]);
    if (u.zimmer) z.push(['bett', 'Zimmer', esc(u.zimmer)]);
    el.innerHTML = '<div class="ct-uk-info"><span class="ct-label">Auf einen Blick</span><dl>' + z.map(function (x) { return '<div>' + ico(x[0]) + '<dt>' + x[1] + '</dt><dd>' + x[2] + '</dd></div>'; }).join('') + '</dl>' + (u.maps ? '<a class="ct-link ct-uk-maps" href="' + esc(u.maps) + '" target="_blank" rel="noopener">Lage in Google Maps ansehen ' + ico('extern') + '</a>' : '') + '</div>';
  };
  C.ausstattung = function (el, D) {
    var u = D.U[el.dataset.id]; if (!u) return; var a = ausstattung(u); if (!a.length && !u.maps) return;
    var zeile = function (x) { var p = x.t.indexOf(' ('); return '<li>' + ico(x.ico) + '<span><strong>' + esc(p < 0 ? x.t : x.t.slice(0, p)) + '</strong>' + (p < 0 ? '' : ' <em>' + esc(x.t.slice(p + 1)) + '</em>') + '</span></li>'; };
    el.innerHTML = '<div class="ct-uk-liste' + (a.length > 8 ? ' viele' : '') + '"><span class="ct-label">Ausstattung</span><ul>' + a.map(zeile).join('') + '</ul>' +
      (u.maps && el.dataset.maps !== 'nein' ? '<a class="ct-link ct-uk-maps" href="' + esc(u.maps) + '" target="_blank" rel="noopener">Lage in Google Maps ansehen ' + ico('extern') + '</a>' : '') + '</div>';
  };

  function teile(s, n) { var p = String(s).split('::').map(function (x) { return x.trim(); }); while (p.length < n) p.push(''); return p; }
  C.chips = function (el) {
    var l = liste(el.dataset.links);
    el.innerHTML = (el.dataset.titel ? '<span class="ct-label" style="margin-bottom:10px">' + esc(el.dataset.titel) + '</span>' : '') + '<div class="ct-chips' + (el.dataset.stil === 'reiter' ? ' reiter' : '') + '">' + l.map(function (x) {
      var i = x.indexOf('='), t = i < 0 ? x : x.slice(0, i), u = i < 0 ? '' : x.slice(i + 1);
      return u ? '<a class="ct-chip-r" href="' + esc(u) + '">' + esc(t) + '</a>' : '<span class="ct-chip-r an">' + esc(t) + '</span>';
    }).join('') + '</div>';
  };
  C.fakten = function (el) {
    var l = liste(el.dataset.fakten).map(function (x) { return teile(x, 3); });
    if (el.dataset.stil === 'chips') { el.innerHTML = '<div class="ct-fakten-chips">' + l.map(function (x) { return '<span class="ct-chip">' + ico(x[0]) + esc(x[1]) + '</span>'; }).join('') + '</div>'; return; }
    el.innerHTML = '<div class="ct-kacheln ct-fakten" style="--n:' + (+el.dataset.n || 3) + '">' + l.map(function (x) {
      var breit = x[1].charAt(0) === '!';
      return '<div class="ct-kachel' + (breit ? ' breit' : '') + '">' + ico(x[0]) + '<small>' + esc(breit ? x[1].slice(1) : x[1]) + '</small><strong>' + esc(x[2]) + '</strong></div>';
    }).join('') + '</div>';
  };
  C.themen = function (el) {
    var l = liste(el.dataset.themen).map(function (x) { return teile(x, 4); });
    el.innerHTML = '<div class="ct-themen">' + l.map(function (x) {
      var tag = x[3] ? 'a' : 'div';
      return '<' + tag + ' class="ct-thema' + (x[3] ? '' : ' leer') + '"' + (x[3] ? ' href="' + esc(x[3]) + '"' : '') + '>' + ico(x[0]) + '<strong>' + esc(x[1]) + '</strong><p>' + esc(x[2]) + '</p><small>' + (x[3] ? 'Weiterlesen →' : 'In Vorbereitung') + '</small></' + tag + '>';
    }).join('') + '</div>';
  };
  C.collage = function (el) {
    var k = [].slice.call(el.children).filter(function (x) { return x.dataset && x.dataset.titel; });
    if (!k.length) return;
    var live = el.dataset.stil === 'live';
    el.innerHTML = '<div class="ct-collage' + (live ? ' live' : '') + '">' + k.map(function (x) {
      if (live) { var lu = x.dataset.url, lb = '<img src="' + esc(x.dataset.bild) + '" alt="' + esc(x.dataset.alt || x.dataset.titel) + '" loading="lazy">';
        return '<div class="ct-col-zeile"' + (x.id ? ' id="' + esc(x.id) + '"' : '') + '>' + (lu ? '<a class="ct-col-bild" href="' + esc(lu) + '">' + lb + '</a>' : '<div class="ct-col-bild">' + lb + '</div>') + '<div class="ct-col-text"><h3>' + esc(x.dataset.titel) + '</h3><hr class="ct-hr">' + x.innerHTML + '</div></div>'; }
      var u = x.dataset.url, bild = '<img src="' + esc(x.dataset.bild) + '" alt="' + esc(x.dataset.alt || 'Fotos und Karte: ' + x.dataset.titel) + '" loading="lazy">';
      return '<div class="ct-col-zeile"' + (x.id ? ' id="' + esc(x.id) + '"' : '') + '>' + (u ? '<a class="ct-col-bild" href="' + esc(u) + '" tabindex="-1">' + bild + '</a>' : '<div class="ct-col-bild">' + bild + '</div>') +
        '<div class="ct-col-text"><h3>' + (u ? '<a href="' + esc(u) + '">' + esc(x.dataset.titel) + '</a>' : esc(x.dataset.titel)) + '</h3>' + x.innerHTML + (u ? '<a class="ct-link ct-col-mehr" href="' + esc(u) + '">' + esc(x.dataset.link || 'Mehr erfahren') + ' →</a>' : '') + '</div></div>';
    }).join('') + '</div>';
  };
  C.streifen = function (el) {
    var b = liste(el.dataset.bilder), a = liste(el.dataset.alt); if (!b.length) return;
    var L = b.map(function (s, i) { return { src: s.replace(/\/transf\/[^/]+\//, '/transf/none/'), cap: a[i] || '' }; });
    var mehr = b.length > 1;
    el.innerHTML = '<div class="ct-str"><div class="ct-str-bahn">' + b.map(function (s, i) { return '<figure data-i="' + i + '"><img src="' + esc(s) + '" alt="' + esc(a[i] || '') + '"' + (i ? ' loading="lazy"' : '') + '>' + (a[i] ? '<figcaption>' + esc(a[i]) + '</figcaption>' : '') + '</figure>'; }).join('') + '</div>' +
      (mehr ? '<button type="button" class="ct-str-p zur" aria-label="Vorheriges Foto">' + ico('links') + '</button><button type="button" class="ct-str-p vor" aria-label="Nächstes Foto">' + ico('rechts') + '</button>' : '') + '</div>' +
      (mehr ? '<div class="ct-str-dots">' + b.map(function (_, i) { return '<i' + (i ? '' : ' class="on"') + '></i>'; }).join('') + '</div>' : '');
    var bahn = el.querySelector('.ct-str-bahn'), dots = el.querySelectorAll('.ct-str-dots i');
    var akt = function () { return Math.round(bahn.scrollLeft / bahn.clientWidth); };
    var geh = function (i) { i = (i + b.length) % b.length; bahn.scrollTo({ left: i * bahn.clientWidth, behavior: 'smooth' }); };
    bahn.addEventListener('scroll', function () { var i = akt(); [].forEach.call(dots, function (d, j) { d.classList.toggle('on', i === j); }); }, { passive: true });
    if (mehr) { el.querySelector('.zur').onclick = function () { geh(akt() - 1); }; el.querySelector('.vor').onclick = function () { geh(akt() + 1); }; }
    bahn.addEventListener('click', function (e) { var f = e.target.closest('figure'); if (f) lightbox(L, +f.dataset.i); });
  };
  C.klima = function (el) {
    var b = liste(el.dataset.bilder), t = liste(el.dataset.titel); if (!b.length) return;
    var L = b.map(function (s, i) { return { src: s, cap: 'Klimadiagramm ' + (t[i] || '') }; });
    if (el.dataset.stil === 'live') {
      var o = liste(el.dataset.orte);
      el.innerHTML = '<div class="ct-klima live">' + b.map(function (s, i) { return '<figure data-i="' + i + '"><p class="ct-kl-kopf">Klimadiagramm<br><strong>' + esc(o[i] || '') + '</strong></p><img src="' + esc(s) + '" alt="Klimadiagramm ' + esc(o[i] || t[i] || '') + '" loading="lazy"><figcaption>' + esc(t[i] || '') + '</figcaption></figure>'; }).join('') + '</div>';
      el.addEventListener('click', function (e) { var f = e.target.closest('figure'); if (f) lightbox(L, +f.dataset.i); });
      return;
    }
    el.innerHTML = '<div class="ct-klima">' + b.map(function (s, i) { return '<figure data-i="' + i + '"><img src="' + esc(s) + '" alt="Klimadiagramm ' + esc(t[i] || '') + '" loading="lazy"><figcaption>' + esc(t[i] || '') + '</figcaption></figure>'; }).join('') + '</div>';
    el.addEventListener('click', function (e) { var f = e.target.closest('figure'); if (f) lightbox(L, +f.dataset.i); });
  };

  C.bildwand = function (el) {
    var b = liste(el.dataset.bilder), a = String(el.dataset.alt || '').split('|'), N = 9;
    if (!b.length) return;
    var bloecke = Math.ceil(b.length / N), hero = el.dataset.stil === 'hero', k = 0, seite = 0, laeuft = false, wisch = 0;
    el.classList.add('ct-bw-huelle'); if (hero) el.classList.add('ct-bw-hero');
    el.setAttribute('role', 'region'); el.setAttribute('aria-roledescription', 'Bildergalerie');
    el.setAttribute('aria-label', el.dataset.titel || 'Fotos aus Kolumbien, zum Blättern anklicken'); el.tabIndex = 0;
    var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function seiten() { return Math.max(1, Math.ceil(bloecke / k)); }
    function zelle(p, r, c) { var blk = (p * k + Math.floor(c / 3)) % bloecke, i = blk * N + r * 3 + c % 3; return i < b.length ? i : i % b.length; }
    function markiere() {
      var n = seiten();
      [].forEach.call(el.querySelectorAll('.ct-dots i'), function (d, j) { d.classList.toggle('on', j === seite); });
      var sr = el.querySelector('.ct-bw-sr'); if (sr) sr.textContent = 'Collage ' + (seite + 1) + ' von ' + n;
    }
    function vorladen() {
      var n = seiten(); if (n < 2) return; var p = (seite + 1) % n;
      for (var r = 0; r < 3; r++) for (var c = 0; c < 3 * k; c++) { var im = new Image(); im.src = b[zelle(p, r, c)]; }
    }
    function baue() {
      var nk = hero && el.clientWidth >= 700 ? 2 : 1;
      if (nk === k) return; k = nk; seite = Math.min(seite, seiten() - 1);
      var h = '<div class="ct-bw-rahmen"><div class="ct-bw-fenster">' + raster(seite) + '</div>' + (seiten() > 1 ? '<div class="ct-pfeile-ueber"><button type="button" class="ct-pfeil" data-d="-1" aria-label="Vorherige Fotos">' + ico('links') + '</button><button type="button" class="ct-pfeil" data-d="1" aria-label="Nächste Fotos">' + ico('rechts') + '</button></div>' : '') + '</div>';
      var dots = ''; for (var j = 0; j < seiten(); j++) dots += '<i></i>';
      h += '<div class="ct-bw-fuss">' + (seiten() > 1 ? '<div class="ct-dots" aria-hidden="true">' + dots + '</div>' : '') + '<span class="ct-bw-sr" aria-live="polite"></span></div>';
      el.innerHTML = h; markiere(); vorladen();
    }
    function raster(p) {
      var h = '<div class="ct-bw" style="--sp:' + (3 * k) + '">';
      for (var r = 0; r < 3; r++) for (var c = 0; c < 3 * k; c++) { var i = zelle(p, r, c); h += '<figure><img src="' + esc(b[i]) + '" alt="' + esc(a[i] || '') + '"></figure>'; }
      return h + '</div>';
    }
    function geh(d) {
      var n = seiten(); if (laeuft || n < 2) return;
      seite = (seite + d + n) % n; markiere();
      var fe = el.querySelector('.ct-bw-fenster'), alt = fe.querySelector('.ct-bw');
      fe.insertAdjacentHTML('beforeend', raster(seite));
      var neu = fe.lastElementChild;
      if (still) { fe.removeChild(alt); vorladen(); return; }
      laeuft = true; neu.classList.add('ct-bw-rein'); neu.style.transform = 'translateX(calc(' + (d * 100) + '% + ' + (d * 24) + 'px))';
      neu.getBoundingClientRect();
      alt.classList.add('ct-bw-gleit'); neu.classList.add('ct-bw-gleit');
      alt.style.transform = 'translateX(calc(' + (-d * 100) + '% - ' + (d * 24) + 'px))'; neu.style.transform = 'translateX(0)';
      var fertig = false, ende = function () {
        if (fertig) return; fertig = true;
        if (alt.parentNode) fe.removeChild(alt);
        neu.classList.remove('ct-bw-rein', 'ct-bw-gleit'); neu.style.transform = ''; laeuft = false; vorladen();
      };
      neu.addEventListener('transitionend', ende); setTimeout(ende, 800);
    }
    el.addEventListener('click', function (e) {
      if (Date.now() - wisch < 500) return;
      var p = e.target.closest('[data-d]'); if (p) { geh(+p.dataset.d); return; }
      if (e.target.closest('.ct-bw')) geh(1);
    });
    el.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { geh(1); e.preventDefault(); } else if (e.key === 'ArrowLeft') { geh(-1); e.preventDefault(); }
    });
    var x0 = null, y0 = 0;
    el.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
    el.addEventListener('touchend', function (e) {
      if (x0 === null) return; var t = e.changedTouches[0], dx = t.clientX - x0, dy = t.clientY - y0; x0 = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) { wisch = Date.now(); geh(dx < 0 ? 1 : -1); }
    }, { passive: true });
    baue();
    if (hero) window.addEventListener('resize', function () { if (!laeuft) baue(); });
  };

  var REIHENFOLGE = ['bildwand', 'formular', 'gaestebuch', 'akkordeon', 'breadcrumb', 'bildraster', 'titel', 'eckdaten', 'highlights', 'preisbox', 'steckbrief', 'vertrauen', 'betreuung', 'galerie', 'etappen', 'reiseverlauf', 'ablauf', 'unterkuenfte', 'partnerkarte', 'zitate', 'passt-zu', 'bausteine', 'uk-karten', 'uk-eckdaten', 'uk-info', 'ausstattung', 'chips', 'fakten', 'themen', 'collage', 'streifen', 'klima', 'karten', 'regionen', 'regionen-chips', 'regionskarte', 'abschluss', 'sprungnavi', 'anfrage-leiste'];
  var OHNE_TABELLE = ['bildwand', 'formular', 'gaestebuch', 'akkordeon', 'breadcrumb', 'bildraster', 'galerie', 'chips', 'fakten', 'themen', 'collage', 'streifen', 'klima'];
  function rendere(D, nur) {
    D = bereite(D);
    REIHENFOLGE.forEach(function (n) {
      if (nur && nur.indexOf(n) < 0) return;
      [].forEach.call(document.querySelectorAll('[data-ct="' + n + '"]'), function (el) {
        if (el.dataset.ctFertig && n !== 'anfrage-leiste') return;
        try { el.classList.add('ct'); C[n](el, D); el.dataset.ctFertig = '1'; } catch (e) { if (window.console) console.warn('[CT]', n, e); }
      });
    });
    var grau = /farbe=grau/.test(location.search);
    [].forEach.call(document.querySelectorAll('.ct-seite'), function (s) { s.classList.add('ct'); if (stil2() && s.dataset.stil !== '1') s.classList.add('ct-stil2'); if (grau || s.dataset.farbe === 'grau') s.classList.add('ct-grau'); });
    seitenKlassen();
  }
  function seitenKlassen() {
    if (document.querySelector('.ct-seite') || !document.querySelector('[data-ct]')) return;
    var b = document.body; b.classList.add('ct-mix');
    if (stil2()) b.classList.add('ct-stil2');
    if (/farbe=grau/.test(location.search) || document.querySelector('[data-ct-farbe=grau]')) b.classList.add('ct-grau');
  }
  function hochKnopf() {
    if (document.querySelector('.ct-hoch')) return;
    var b = document.createElement('button'); b.type = 'button'; b.className = 'ct ct-hoch'; b.setAttribute('aria-label', 'Nach oben'); b.innerHTML = ico('links');
    b.onclick = function () { window.scrollTo({ top: 0, behavior: 'smooth' }); };
    document.body.appendChild(b);
    window.addEventListener('scroll', function () { b.classList.toggle('zeigen', window.pageYOffset > 600); }, { passive: true });
  }
  function neueTabs() {
    document.addEventListener('click', function (e) {
      var a = e.target.closest ? e.target.closest('a[href]') : null;
      if (!a || a.target || !a.closest('#content_area, .ct') || a.pathname === location.pathname) return;
      var uk = /^\/unterkuenfte\/./.test(a.pathname) && !/^\/unterkuenfte\//.test(location.pathname);
      if (uk || /^\/reiseanfrage(\/|$)/.test(a.pathname) || a.closest('[data-ct="passt-zu"]')) { a.target = '_blank'; a.rel = 'noopener'; }
    }, true);
  }
  function start() {
    if (!document.querySelector('.ct-seite, [data-ct]')) return;
    injectCSS(); seitenKlassen(); hochKnopf(); neueTabs();
    var lokal = window.CT_DATA, cache = ladeCache();
    if (lokal) { rendere(lokal); return; }
    if (cache) rendere(cache.d);
    if (!cache || Date.now() - cache.t > CFG.cacheMin * 60000) {
      if (!cache) rendere({}, OHNE_TABELLE);
      holeAlles().then(function (d) { speichere(d); if (!cache) rendere(d); }).catch(function (e) { if (!cache) rendere({}, ['sprungnavi']); if (window.console) console.warn('[CT] Tabelle nicht erreichbar', e); });
    }
  }
  window.CT = { loaded: true, start: start, rendere: rendere, C: C };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
