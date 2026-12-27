import { READING_FONTS } from './readingFonts';
import { KEYS, LANG_COOKIE, WEEK } from './storageKeys';

/** Sent when the reading font or the page has changed. `<html data-wiki-font>` names the font. */
export const FONT_EVENT = 'wiki:font';

/**
 * Runs before the first paint, from the page itself, so that a page opens the way this reader reads and nothing moves
 * afterwards. What only this browser knows is settled here: text size, reading font, which shelves home will have. The
 * page was written in `served`; a reader of the other language is remembered in a cookie, so the next page comes right
 * from the server (next.config.ts), and this one waits, blank, for the moment it takes to change.
 *
 * A reading font is fetched only when chosen. The text waits for it, but not long: what comes late is used from the next
 * page on, because lines that break anew under the reader's eyes are worse than one page in the usual font.
 */
export const bootScript = (served: 'ko' | 'en') => `(function(){var d=document.documentElement,L=localStorage;
function read(k){try{return JSON.parse(L.getItem(k))||{}}catch(e){return {}}}
function wait(what,longest){d.setAttribute('data-wait-'+what,'');setTimeout(function(){d.removeAttribute('data-wait-'+what)},longest)}
var FONTS=${JSON.stringify(READING_FONTS)},css={},turn=0;
var parsed=new Promise(function(r){document.addEventListener('DOMContentLoaded',r)});
function font(){var name=d.getAttribute('data-wiki-font'),f=FONTS[name],mine=++turn;
d.removeAttribute('data-font-late');d.removeAttribute('data-wait-font');if(!f)return;
d.setAttribute('data-wait-font','');
css[name]=css[name]||new Promise(function(r){var l=document.createElement('link');l.rel='stylesheet';l.href='/fonts/'+f.folder+'/font.css';l.onload=l.onerror=r;document.head.appendChild(l)});
function show(late){if(mine!==turn)return;turn++;
if(late){d.setAttribute('data-font-late','');var t=(document.querySelector('.wiki-main')||d).textContent;css[name].then(function(){[400,700].forEach(function(w){document.fonts.load(w+' 1em "'+f.family+'"',t).catch(function(){})})})}
d.removeAttribute('data-wait-font')}
setTimeout(show,1500,true);
Promise.all([css[name],parsed]).then(function(){d.offsetHeight;return document.fonts.ready}).then(function(){show()})}
addEventListener('${FONT_EVENT}',font);
d.lang='${served}';
try{
var v=read('${KEYS.view}'),lang=v.lang||(/^ko\\b/i.test(navigator.language)?'ko':'en');
if(lang!=='${served}'){d.lang=lang;document.cookie='${LANG_COOKIE}='+lang+';path=/;max-age=31536000;samesite=lax';wait('lang',4000)}
if(v.figure==='hand')wait('figure',4000);
if(FONTS[v.font]){d.setAttribute('data-wiki-font',v.font);font()}
var p=read('${KEYS.journal}').pages||{},r=read('${KEYS.recent}'),s=r.length?['recent']:[],old=Date.now()-${WEEK},again,noted;
Object.keys(p).forEach(function(k){var e=p[k]||{},m=e.marks||[];if(m.length&&Date.parse(m[m.length-1].at)<old)again=1;if(e.note)noted=1});
if(Object.keys(p).length)wait('mine',4000);
if(again)s.push('again');if(noted)s.push('noted');d.setAttribute('data-shelves',s.join(' '))
}catch(e){}
try{var z=+L.getItem('${KEYS.scale}');
if(z>=0.85&&z<=1.3&&z!==1){var u=navigator.userAgent,t=navigator.maxTouchPoints||0;
if(/Android|iPhone|iPad|iPod|Mobile/i.test(u)||(/Macintosh/.test(u)&&t>1)||(t>0&&matchMedia('(pointer: coarse)').matches)){
var w=innerWidth,m=document.querySelector('meta[name=viewport]');d.dataset.uiBase=w;
if(m&&w/z>=320)m.content='width='+Math.round(w/z)+', initial-scale='+z.toFixed(2)+', minimum-scale='+z.toFixed(2)+', maximum-scale='+z.toFixed(2)+', user-scalable=no, viewport-fit=cover'
}else if(z>=0.9&&z<=1.2)d.style.zoom=z}
}catch(e){}})()`;
