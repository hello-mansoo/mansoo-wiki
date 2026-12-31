import { fontFolder, READING_FONTS } from './readingFonts';
import { KEYS, LANG_COOKIE, WEEK } from './storageKeys';
import { TEXT_SIZES } from './textSizes';

const FONTS = Object.fromEntries(Object.entries(READING_FONTS).map(([key, font]) => [key, font && { family: font.family, folder: fontFolder(font) }]));

/** Sent when the page, the reading font or the figure style has changed. `<html data-wiki-font data-wiki-figure>` name them. */
export const FONT_EVENT = 'wiki:font';

/**
 * Runs before the first paint, from the page itself, so that a page opens the way this reader reads and nothing moves
 * afterwards. What only this browser knows is settled here: text size, reading font, which shelves home will have. The
 * page was written in `served`; a reader of the other language is remembered in a cookie, so the next page comes right
 * from the server (next.config.ts), and this one waits, blank, for the moment it takes to change.
 *
 * The installed wiki opens with the number of its look in the address (appLook.ts). That is kept, and taken out before anyone
 * counts the address.
 *
 * A page is shown once all of it is here. A browser paints what has come so far, and on a slow connection the article would
 * jump aside when the column beside it arrives.
 *
 * A font is fetched only when chosen: for the text, or for the words in handwritten figures. The page waits for it, but not
 * long: what comes late is used from the next page on, because lines that break anew under the reader's eyes are worse than
 * one page in the usual font.
 */
export const bootScript = (served: 'ko' | 'en') => `(function(){var d=document.documentElement;
function read(k){try{return JSON.parse(localStorage.getItem(k))||{}}catch(e){return {}}}
function wait(what,longest){d.setAttribute('data-wait-'+what,'');setTimeout(function(){d.removeAttribute('data-wait-'+what)},longest)}
var FONTS=${JSON.stringify(FONTS)},css={},turn=0;
var parsed=new Promise(function(r){document.addEventListener('DOMContentLoaded',r)});
function files(f){return css[f.folder]=css[f.folder]||new Promise(function(r){var l=document.createElement('link');l.rel='stylesheet';l.href=f.folder+'/font.css';l.onload=l.onerror=r;document.head.appendChild(l)})}
function letters(f,where){return Promise.all([files(f),parsed]).then(function(){var t='';document.querySelectorAll(where).forEach(function(e){t+=e.textContent});
return Promise.all([400,700].map(function(w){return document.fonts.load(w+' 1em "'+f.family+'"',t).catch(function(){})}))})}
function font(){var f=FONTS[d.getAttribute('data-wiki-font')],all=[],mine=++turn;
if(f)all.push(letters(f,'.wiki-main'));if(d.getAttribute('data-wiki-figure')==='hand')all.push(letters(FONTS.hand,'.wiki-sketch'));
d.removeAttribute('data-font-late');d.removeAttribute('data-wait-font');if(!all.length)return;
d.setAttribute('data-wait-font','');
function show(late){if(mine!==turn)return;turn++;if(late)d.setAttribute('data-font-late','');d.removeAttribute('data-wait-font')}
setTimeout(show,1500,true);
Promise.all(all).then(function(){d.offsetHeight;return document.fonts.ready}).then(function(){show()})}
addEventListener('${FONT_EVENT}',font);
try{var app=/^\\?app=(\\d+)$/.exec(location.search);if(app){history.replaceState(null,'',location.pathname);if(+app[1]>(+localStorage.getItem('${KEYS.look}')||0))localStorage.setItem('${KEYS.look}',app[1])}}catch(e){}
d.lang='${served}';
wait('page',4000);parsed.then(function(){d.removeAttribute('data-wait-page')});
try{
var v=read('${KEYS.view}'),lang=v.lang||(/^ko\\b/i.test(navigator.language)?'ko':'en');
if(lang!=='${served}'){d.lang=lang;document.cookie='${LANG_COOKIE}='+lang+';path=/;max-age=31536000;samesite=lax';wait('lang',4000)}
if(v.figure==='hand'){d.setAttribute('data-wiki-figure','hand');wait('figure',4000)}
if(FONTS[v.font])d.setAttribute('data-wiki-font',v.font);
font();
var p=read('${KEYS.journal}').pages||{},r=read('${KEYS.recent}'),s=r.length?['recent']:[],old=Date.now()-${WEEK},again,noted;
Object.keys(p).forEach(function(k){var e=p[k]||{},m=e.marks||[];if(m.length&&Date.parse(m[m.length-1].at)<old)again=1;if(e.note)noted=1});
if(Object.keys(p).length)wait('mine',4000);
if(again)s.push('again');if(noted)s.push('noted');d.setAttribute('data-shelves',s.join(' '))
}catch(e){}
try{var S=${JSON.stringify(TEXT_SIZES)},z=+localStorage.getItem('${KEYS.scale}');
if(S.steps.indexOf(z)>=0&&z!==1){var u=navigator.userAgent,t=navigator.maxTouchPoints||0,w=innerWidth;
var touch=/Android|iPhone|iPad|iPod|Mobile/i.test(u)||(/Macintosh/.test(u)&&t>1)||(t>0&&matchMedia('(pointer: coarse)').matches);
z=S.steps.filter(function(s){return s<=z&&(s===1||(touch?w/s>=S.narrowest:s>=S.zoom[0]&&s<=S.zoom[1]))}).pop()||1;
if(touch){var m=document.querySelector('meta[name=viewport]');d.dataset.uiBase=w;
if(m&&z!==1)m.content='width='+Math.round(w/z)+', initial-scale='+z.toFixed(2)+', minimum-scale='+z.toFixed(2)+', maximum-scale='+z.toFixed(2)+', user-scalable=no, viewport-fit=cover'
}else if(z!==1)d.style.zoom=z}
}catch(e){}})()`;
