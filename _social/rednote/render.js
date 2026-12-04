const { chromium } = require('playwright');
const posts = require('./posts.js');
const md = s => (s||'').replace(/\*\*(.+?)\*\*/g,'<b class="t">$1</b>');
const css = `*{box-sizing:border-box;margin:0}body{width:1080px;height:1440px;font-family:Inter,sans-serif;color:#1d2b3a;background:#fff;
display:flex;flex-direction:column;padding:96px 88px 72px}
.cover{background:#1a3a5c;color:#fff}.k{font-size:34px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:#c9a227;margin-bottom:28px}
h1{font-size:92px;line-height:1.08;font-weight:800;margin-bottom:48px}h2{font-size:68px;font-weight:800;color:#1a3a5c;margin-bottom:44px;border-left:14px solid #c9a227;padding-left:28px}
p{font-size:46px;line-height:1.4;margin-bottom:40px}.t{color:#1a3a5c;font-weight:800}.cover .t{color:#f5e6b0}
.ex{font-size:46px;line-height:1.5;background:#edf3fa;border-radius:24px;padding:40px 44px;margin-bottom:40px}.cover .ex{background:#fff;color:#1a3a5c;font-weight:600}
.note{font-size:38px;line-height:1.45;border:4px dashed #c9a227;border-radius:20px;padding:30px 36px}
s{color:#c0392b}.ex b{color:#1a3a5c}
ul{padding:0}li{list-style:none;margin-bottom:34px;font-size:40px;line-height:1.35}li span{display:block;font-size:32px;color:#1f5d5b;margin-top:6px}
.f{margin-top:auto;display:flex;justify-content:space-between;font-size:30px;color:#5a6b7d}.cover .f{color:#c9d6e3}
.big{font-size:40px;line-height:1.4;background:#fff;color:#1a3a5c;border-radius:20px;padding:32px;font-weight:700}`;
function html(post, c, i, n){
  const foot = `<div class="f"><span>englishonline.training</span><span>${c.foot?c.foot+' · ':''}${i+1}/${n}</span></div>`;
  if (c.cta) return `<body class="cover"><div class="k">Practise for free</div><h1>Now try it yourself</h1>
<p>${c.extra||'4 short tasks with instant feedback'}. No sign-up.</p><p>Search <b class="t">English Online Training</b> or type this address:</p>
<div class="big">${post.url.replace('https://','').replace('/','/<wbr>')}</div>${foot}</body>`;
  const body = c.list ? `<ul>${c.list.map(([a,w])=>`<li>${a}${w?`<span>${w}</span>`:''}</li>`).join('')}</ul>`
    : `<p>${md(c.p)}</p>${c.ex?`<div class="ex">${c.ex}</div>`:''}${c.note?`<div class="note">${md(c.note)}</div>`:''}`;
  return c.cover ? `<body class="cover"><div class="k">${c.kicker}</div><h1>${c.h}</h1>${body}${foot}</body>`
                 : `<body><h2>${c.h}</h2>${body}${foot}</body>`;
}
(async()=>{
  const b = await chromium.launch(); const pg = await b.newPage({viewport:{width:1080,height:1440}});
  for (const post of posts) for (const [i,c] of post.cards.entries()){
    await pg.setContent(`<!DOCTYPE html><html lang="en"><style>${css}</style>${html(post,c,i,post.cards.length)}</html>`);
    const over = await pg.evaluate(()=>document.body.scrollHeight>1440);
    if (over) console.log('OVERFLOW', post.slug, i+1);
    await pg.screenshot({path:`out/${post.slug}-${i+1}.png`});
  }
  await b.close();
})();
