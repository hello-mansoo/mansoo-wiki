import { KEYS } from './storageKeys';

/**
 * Runs before the first paint, from the page itself. Two things the server cannot know: the text size kept in this
 * browser (uiScale.ts takes over once React starts), and whether the reader reads in English — the page was written in
 * Korean, so it waits, blank, for the moment it takes to change.
 */
export const BOOT_SCRIPT = `(function(){var d=document.documentElement;try{
var v=JSON.parse(localStorage.getItem('${KEYS.view}')||'{}')||{};
if((v.lang||(/^ko\\b/i.test(navigator.language)?'ko':'en'))==='en'){d.lang='en';d.setAttribute('data-wait','');setTimeout(function(){d.removeAttribute('data-wait')},4000)}
var s=+localStorage.getItem('${KEYS.scale}');
if(s>=0.85&&s<=1.3&&s!==1){var u=navigator.userAgent,t=navigator.maxTouchPoints||0;
if(/Android|iPhone|iPad|iPod|Mobile/i.test(u)||(/Macintosh/.test(u)&&t>1)||(t>0&&matchMedia('(pointer: coarse)').matches)){
var w=innerWidth,m=document.querySelector('meta[name=viewport]');d.dataset.uiBase=w;
if(m&&w/s>=320)m.content='width='+Math.round(w/s)+', initial-scale='+s.toFixed(2)+', minimum-scale='+s.toFixed(2)+', maximum-scale='+s.toFixed(2)+', user-scalable=no, viewport-fit=cover'
}else if(s>=0.9&&s<=1.2)d.style.zoom=s}
}catch(e){}})()`;
