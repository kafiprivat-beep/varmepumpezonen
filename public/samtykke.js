/* Samtykke til maaling paa varmepumpezonen.dk - lavet 3/12-2026.
Google Analytics indlaeses FOERST, naar den besoegende har trykket ja.
Ahrefs Web Analytics saetter ingen cookies og koerer altid - den startes HERFRA,
saa siderne maa IKKE ogsaa have deres eget analytics.ahrefs.com-tag.
Valget gemmes i localStorage under noeglen vz-samtykke (ja eller nej). */
(function () {
var KEY = 'vz-samtykke';
var GA = 'G-1K5Q0WRCB8';
var AHREFS = '9pB4SvBrQU0UhyfMVRTGiw';

function laes() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
function skriv(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

var gaStartet = false;
function startGA() {
if (gaStartet) return;
gaStartet = true;
var s = document.createElement('script');
s.async = true;
s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA;
document.head.appendChild(s);
window.dataLayer = window.dataLayer || [];
window.gtag = function () { window.dataLayer.push(arguments); };
window.gtag('js', new Date());
window.gtag('config', GA);
}

function startAhrefs() {
var a = document.createElement('script');
a.async = true;
a.src = 'https://analytics.ahrefs.com/analytics.js';
a.setAttribute('data-key', AHREFS);
document.head.appendChild(a);
}

function sletCookies() {
var navne = ['_ga', '_ga_' + GA.slice(2), '_gid'];
var vaerter = ['', '; domain=' + location.hostname, '; domain=.' + location.hostname];
for (var i = 0; i < navne.length; i++) {
for (var j = 0; j < vaerter.length; j++) {
document.cookie = navne[i] + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + vaerter[j];
}
}
}

var CSS = '.vz-cc{position:fixed;left:0;right:0;bottom:0;z-index:900;background:#16211c;color:#e8f0ec;border-top:4px solid #138a5e;box-shadow:0 -10px 30px -12px rgba(0,0,0,.55)}'
+ '.vz-cc-in{max-width:1120px;margin:0 auto;padding:16px 24px;display:flex;gap:20px;align-items:center;flex-wrap:wrap}'
+ '.vz-cc-in p{margin:0;flex:1 1 320px;font-size:.92rem;line-height:1.6;color:#b1c4ba}'
+ '.vz-cc-in p strong{color:#fff}'
+ '.vz-cc-in a{color:#5fd3a4;text-decoration:underline}'
+ '.vz-cc-btns{display:flex;gap:10px;flex-wrap:wrap}'
+ '.vz-cc-btns button{font:inherit;cursor:pointer;padding:12px 20px;font-weight:700;font-size:.95rem;border:1px solid #33473e;background:#21322a;color:#e8f0ec}'
+ '.vz-cc-btns button:hover{border-color:#5fd3a4}'
+ '.vz-cc-btns button.ja{background:#138a5e;color:#ffffff;border-color:#138a5e}'
+ '.vz-cc-btns button.ja:hover{background:#138a5e;border-color:#138a5e}'
+ '#samtykke-status{margin:1.4em 0 1.8em;padding:18px 20px;border-left:4px solid #138a5e;background:rgba(127,127,127,.12)}'
+ '#samtykke-status .vz-valg{margin:0 0 12px;font-size:1rem}'
+ '#samtykke-status .vz-cc-btns button{background:#16211c;color:#e8f0ec;border-color:#16211c}'
+ '#samtykke-status .vz-cc-btns button.ja{background:#138a5e;border-color:#138a5e;color:#ffffff}'
+ '@media(max-width:620px){.vz-cc-in{padding:14px 18px}.vz-cc-btns{width:100%}.vz-cc-btns button{flex:1 1 auto}}';

function stil() {
if (document.getElementById('vz-cc-stil')) return;
var st = document.createElement('style');
st.id = 'vz-cc-stil';
st.textContent = CSS;
document.head.appendChild(st);
}

function klik(rod, efter) {
rod.addEventListener('click', function (e) {
var t = e.target;
while (t && t !== rod && !t.getAttribute('data-svar')) t = t.parentNode;
if (!t || t === rod) return;
var svar = t.getAttribute('data-svar');
skriv(svar);
efter(svar);
});
}

function visBanner() {
stil();
var b = document.createElement('div');
b.className = 'vz-cc';
b.id = 'vz-cc';
b.setAttribute('role', 'dialog');
b.setAttribute('aria-label', 'Samtykke til måling af besøg');
b.innerHTML = '<div class="vz-cc-in"><p><strong>Må vi tælle dit besøg?</strong> Vi bruger Google Analytics til at se, hvilke sider om varmepumperne der bliver læst. Det sætter to cookies i din browser. Siger du nej, indlæser vi det ikke, og der bliver ikke sat nogen cookies. <a href="/privatlivspolitik/">Se hvad der kører på siden</a>.</p>'
+ '<div class="vz-cc-btns"><button type="button" data-svar="nej">Nej tak</button><button type="button" class="ja" data-svar="ja">Ja, I må gerne</button></div></div>';
document.body.appendChild(b);
klik(b, function (svar) {
b.parentNode.removeChild(b);
if (svar === 'ja') startGA(); else sletCookies();
visStatus();
});
}

function visStatus() {
var el = document.getElementById('samtykke-status');
if (!el) return;
stil();
var v = laes();
var tekst;
if (v === 'ja') tekst = 'Dit valg lige nu: <strong>ja</strong>. Google Analytics er indlæst, og de to cookies kan sættes.';
else if (v === 'nej') tekst = 'Dit valg lige nu: <strong>nej</strong>. Google Analytics indlæses ikke, og vi sætter ingen cookies.';
else tekst = 'Du har ikke svaret endnu. Google Analytics er ikke indlæst, og vi har ikke sat cookies.';
el.innerHTML = '<p class="vz-valg">' + tekst + '</p>'
+ '<div class="vz-cc-btns"><button type="button" class="ja" data-svar="ja">Ja, I må gerne tælle mit besøg</button><button type="button" data-svar="nej">Nej tak</button></div>';
}

// Cookierne ryddes ved HVER indlaesning, hvor svaret ikke er ja - ellers naaede
// GA at saette _ga og _ga_<id> igen i millisekunderne foer reloadet (maalt paa
// oplevelsesgaveguiden 13/8-2026).
if (laes() === 'ja') startGA(); else sletCookies();
startAhrefs();

function klar() {
var el = document.getElementById('samtykke-status');
if (el) klik(el, function (svar) { if (svar !== 'ja') sletCookies(); location.reload(); });
if (!laes()) visBanner();
visStatus();
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', klar);
else klar();
})();
