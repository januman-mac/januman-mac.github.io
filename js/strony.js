/* Strony wiedzy, film, atlas „porównaj”, pracownia pomiaru, ankieta, konkurs i baza odpowiedzi.
   Wersja demonstracyjna: żadne dane nie są zapisywane ani wysyłane. */
const ZNAK_HISTORIA='Pewnego dnia łopata rolnika uderzyła w kamień. Rolnik podniósł go z ziemi i rozchylił wzdłuż pęknięcia. W zagłębieniu zobaczył odcisk kłosa żyta. Wziął odłamek w obie dłonie i potarł go tak, jak od lat rozcierał kłosy, żeby wyłuskać ziarno. Potem lekko dmuchnął w dłonie. Pył uleciał, a kiedy je otworzył, zobaczył, że zwykły polny kamień przemienił się w złoto. Tak narodził się znak kampanii »Polskie zboża na wagę złota«. Na stronie przez odcisk kłosa widać łan żyta. Tu rośnie chleb.';
const ATLAS=['zyto','pszenica','jeczmien','owies','pszenzyto','kukurydza'];
const SPRAWDZONO='2 grudnia 2026';
const ATLAS_CAP={pszenzyto:['Pszenżyto · kwiatostan, widok z góry. Od pszenicy ościstej odróżnisz je po dłuższym kłosie i dłuższym ziarniaku.','Ziarniaki pszenżyta: dłuższe niż u pszenicy'],
 'dawne-zboza':['Orkisz · kłos pszenicy oplewionej, widok z góry','Orkisz · kłoski z ziarnem w plewach i ziarno wyłuskane']};
const sec=(h,t)=>'<section><h2>'+h+'</h2><p>'+t+'</p></section>';
const secOf=(p,h)=>(p.sections.find(x=>x.h===h)||{}).text||'';
const plNorm=s=>String(s).toLocaleLowerCase('pl').normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/ł/g,'l');

/* ---------- Film „Od ziarna do chleba” ---------- */
const FILM=window.DANE.film;
function videoTag(id){
 return '<video class="filmvideo"'+(id?' id="'+id+'"':'')+' controls preload="metadata" playsinline poster="'+FILM.plakat+'" width="1920" height="1080" aria-label="Film „Od ziarna do chleba”. Sceny wygenerowane przez AI, postacie fikcyjne.">'
  +'<source src="'+FILM.mp4_720+'" type="video/mp4" media="(max-width: 1100px)"><source src="'+FILM.mp4_1080+'" type="video/mp4">'
  +'<track kind="captions" src="'+FILM.vtt+'" srclang="pl" label="Polski" default>'
  +'<p>Twoja przeglądarka nie odtwarza wideo. <a href="'+FILM.mp4_720+'">Pobierz film (MP4)</a>.</p></video>';
}
const filmNote='Film „Od ziarna do chleba” · '+FILM.czas+' · sceny AI, postacie fikcyjne';
function filmFigure(cl){
 return '<figure class="specimen '+cl+' filmfig"><span class="printbody"><span class="crop filmcrop">'+videoTag()+'</span><figcaption><span class="fl">Film <span class="flong">„Od ziarna do chleba” · '+FILM.czas+'</span></span> · sceny AI<span class="flong">, postacie fikcyjne</span> · <a href="/jak/czytaj#obejrzyj-film">Transkrypcja</a></figcaption></span></figure>';
}
function transcript(){
 return '<ol class="transcript">'+FILM.napisy.map(c=>'<li><time>'+c.od+'</time> '+esc(c.tekst)+'</li>').join('')+'</ol><p class="filmmeta">Poza tymi kwestiami film nie ma narracji: słychać muzykę i odgłosy pracy w polu, w młynie i w kuchni. '+esc(FILM.opis)+'</p>';
}
function filmBlock(){
 return '<section class="filmblock" id="obejrzyj-film"><h2>Film: Od ziarna do chleba</h2><figure class="filmwrap">'+videoTag('film-czytaj')+'<figcaption>'+filmNote+'. Napisy po polsku włączysz w odtwarzaczu (CC). Film uruchamiasz sam(a).</figcaption></figure><h3>Transkrypcja</h3>'+transcript()+'</section>';
}

/* ---------- Pomocnicze bloki ---------- */
function galleryGrid(){
 return '<div class="galgrid">'+g.map(([id,t,q],i)=>'<a class="galtile" href="/galeria?foto='+(i+1)+'">'+pic('galeria-'+id,'','',{decor:true,sizes:'(max-width: 760px) 50vw, 30vw'})+'<strong>'+t+'</strong><span>'+q+'</span></a>').join('')+'</div>';
}
function gallery(){return galleryGrid()}
function thumbIndex(list,label,cls='articleIndex'){
 return '<nav id="related" class="'+cls+'" aria-label="'+label+'">'+list.map(x=>'<a href="'+x+'" data-tags="'+(RECIPE_TAGS[x]||[]).join(' ')+'">'+articlePhoto(page[x],true)+'<span>'+page[x].title+'</span></a>').join('')+'</nav>';
}
const RECIPE_TAGS={'/przepisy/owsianka':['owies'],'/przepisy/kasza':['owies'],'/przepisy/makaron':['pszenica'],'/przepisy/nalesniki':['pszenica'],'/przepisy/salatka':['pszenica'],'/przepisy/kromka':['zyto']};
function leadFor(path,p){
 if(path==='/czytaj')return '';
 const reading=path.endsWith('/czytaj'),base=reading?path.slice(0,-7):path;
 if(path.startsWith('/atlas/')&&ATLAS.concat('dawne-zboza').includes(path.split('/')[2])){
  const n=KADR[path],z=n+'-ziarniak';
  const g=path.split('/')[2],cap=ATLAS_CAP[g]||['Kwiatostan · widok z góry','Ziarniaki z bliska'];
  return '<div class="atlaspair"><figure>'+pic(n,p.title+': kwiatostan','',{eager:true,sizes:'(max-width: 760px) 92vw, 45vw'})+'<figcaption>'+cap[0]+'</figcaption></figure><figure>'+pic(z,p.title+': ziarniaki','',{sizes:'(max-width: 760px) 92vw, 45vw'})+'<figcaption>'+cap[1]+'</figcaption></figure></div>';
 }
 const cand=reading?[KADR[path],base.slice(1)+'-detal',KADR[base]]:[KADR[path]];
 const n=cand.find(x=>x&&O[x])||cand.find(Boolean);
 return n?leadPhoto(n,p.title):'';
}
function srcList(p){
 const keys=p.sources.filter(k=>k!=='OPZ'&&S[k]);
 if(!keys.length)return '';
 return '<div class="src"><b>Źródła i dalsza lektura</b><br>'+keys.map(k=>'<a target="_blank" rel="noopener" href="'+S[k][1]+'">'+S[k][0]+' ↗︎</a>').join('')+'<small class="checked">Adresy sprawdzone: '+SPRAWDZONO+'.</small></div>';
}

/* ---------- Atlas: porównaj 2 z 6 (15 par) ---------- */
function compareTool(){
 const q=query();let a=q.get('a'),b=q.get('b');if(!ATLAS.includes(a))a='zyto';if(!ATLAS.includes(b)||b===a)b=a==='pszenica'?'zyto':'pszenica';
 return '<section class="calc compare" aria-labelledby="cmp-h"><h2 class="serif" id="cmp-h">Wybierz dwa gatunki</h2><p class="hint">Zaznacz dwa z sześciu. Trzecie zaznaczenie zastępuje najstarsze. Oba kwiatostany pokazujemy w tym samym ujęciu, skali i świetle, na tym samym tle.</p><div class="chips" role="group" aria-label="Gatunki do porównania">'+ATLAS.map(s=>'<button type="button" class="chip" data-g="'+s+'" aria-pressed="'+(s===a||s===b)+'">'+page['/atlas/'+s].title+'</button>').join('')+'</div><div id="cmp-out" aria-live="polite"></div></section>';
}
let cmpSel=[];
function drawCompare(){
 const out=document.getElementById('cmp-out');if(!out)return;
 const [a,b]=cmpSel,rows=[['Nazwa botaniczna','Nazwa botaniczna'],['Kwiatostan','Na roślinie'],['Ziarniak','Ziarniak z bliska'],['Zastosowanie','Od ziarna do produktu'],['Siew','Kiedy siać'],['Zbiór','Kiedy zbierać']];
 const col=s=>{const p=page['/atlas/'+s];return '<figure class="cmpfig">'+pic('atlas-'+s,p.title+': kwiatostan','',{sizes:'(max-width: 760px) 45vw, 30vw'})+'<figcaption><a href="/atlas/'+s+'">'+p.title+' ↗︎</a>'+(s==='pszenzyto'?'<br>Od pszenicy ościstej: dłuższy kłos i dłuższy ziarniak.':'')+'</figcaption></figure><figure class="cmpfig small">'+pic('atlas-'+s+'-ziarniak',p.title+': ziarniaki','',{sizes:'(max-width: 760px) 45vw, 20vw'})+'<figcaption>Ziarniaki</figcaption></figure>'};
 out.innerHTML='<div class="cmpgrid"><div>'+col(a)+'</div><div>'+col(b)+'</div></div><div class="tbl"><table class="cmptable"><caption>Porównanie: '+page['/atlas/'+a].title+' i '+page['/atlas/'+b].title+'</caption><thead><tr><th scope="col">Cecha</th><th scope="col">'+page['/atlas/'+a].title+'</th><th scope="col">'+page['/atlas/'+b].title+'</th></tr></thead><tbody>'+rows.map(([l,h])=>'<tr><th scope="row">'+l+'</th><td>'+secOf(page['/atlas/'+a],h)+'</td><td>'+secOf(page['/atlas/'+b],h)+'</td></tr>').join('')+'</tbody></table></div><p class="hint">Którą z tych różnic zobaczysz także na żywym okazie? Zapisz ją w karcie lekcji.</p>';
 document.querySelectorAll('.chip[data-g]').forEach(c=>c.setAttribute('aria-pressed',String(cmpSel.includes(c.dataset.g))));
 const u='/atlas/porownaj?a='+a+'&b='+b;if(location.pathname+location.search!==u)history.replaceState(history.state,'',u);
}
function initCompare(){
 const q=query();let a=q.get('a'),b=q.get('b');if(!ATLAS.includes(a))a='zyto';if(!ATLAS.includes(b)||b===a)b=a==='pszenica'?'zyto':'pszenica';cmpSel=[a,b];drawCompare();
 document.querySelector('.compare .chips').addEventListener('click',e=>{const c=e.target.closest('.chip');if(!c)return;const s=c.dataset.g;if(cmpSel.includes(s))return;cmpSel=[cmpSel[1],s];drawCompare()});
}

/* ---------- Pracownia pomiaru ---------- */
function calc(three){
 const f=(id,l,ph,help)=>'<label>'+l+'<span class="unitwrap"><input id="'+id+'" autocomplete="off" inputmode="decimal" placeholder="'+ph+'" aria-describedby="'+id+'-h"><i>'+(id==='mu'||id==='ml'?(id==='mu'?'± p.p.':'%'):'%')+'</i></span><small id="'+id+'-h">'+help+'</small></label>';
 return '<section class="calc lab" aria-labelledby="lab-h"><h2 class="serif" id="lab-h">'+(three?'Trzy odczyty: średnia i rozstęp':'Porównaj odczyty z granicą odbiorcy')+'</h2>'
  +'<div class="inputs"><label>Gatunek<select id="mg">'+['Żyto','Pszenica','Jęczmień','Owies','Pszenżyto','Kukurydza'].map(x=>'<option>'+x+'</option>').join('')+'</select></label><label>Cel<select id="mc"><option>Odbiór partii</option><option>Ćwiczenie magazynowe</option><option>Lekcja w klasie</option></select></label>'
  +f('m1','Odczyt A','np. 14,0','wilgotność ziarna, %')+f('m2','Odczyt B','np. 13,9','druga próbka z innego miejsca')+f('m3','Odczyt C'+(three?'':' (opcjonalnie)'),'np. 14,1','trzecia próbka')
  +f('mu','Niepewność miernika','np. 0,5','z instrukcji producenta Twojego urządzenia (rozdział o dokładności)')
  +f('ml','Granica odbiorcy (opcjonalnie)','np. 14,5','wartość z umowy lub warunków ćwiczenia')+'</div>'
  +'<div class="buttons"><button type="button" class="btn green" id="mcount">Oblicz</button><button type="button" class="btn" id="mex">Wstaw przykład</button><button type="button" class="btn" id="mreset">Wyczyść</button></div>'
  +'<div class="result" id="out" role="status" aria-live="polite">Wpisz co najmniej dwa odczyty. Przecinek i kropka działają tak samo.</div>'
  +'<p class="hint">Wynik zaokrąglamy do 0,1 p.p.; liczymy na wartościach wpisanych. Niepewność urządzenia (±) pochodzi od producenta miernika — w przykładzie ±0,5 p.p. to wartość ćwiczeniowa, nie dane konkretnego modelu. Rozrzut próbek to różnica między odczytami z różnych miejsc partii.</p></section>';
}
const fmt=v=>(Math.round(v*10)/10).toLocaleString('pl-PL',{minimumFractionDigits:1,maximumFractionDigits:1});
function parseVal(s){s=String(s).trim().replace(',','.');if(!s)return {empty:true};if(!/^\d{1,3}(\.\d{1,2})?$/.test(s))return {bad:true};return {v:Number(s)}}
function countM(){
 const out=document.getElementById('out'),errs=[],vals=[];
 const read=(id,name,opt,lo,hi)=>{const r=parseVal(document.getElementById(id).value);document.getElementById(id).removeAttribute('aria-invalid');
  if(r.empty){if(!opt){errs.push(name+': puste pole.');document.getElementById(id).setAttribute('aria-invalid','true')}return null}
  if(r.bad||r.v<lo||r.v>hi||(lo===0&&r.v===0&&id!=='mu')){errs.push(name+': wpisz liczbę od '+String(lo).replace('.',',')+' do '+String(hi).replace('.',',')+(id==='mu'?' p.p.':' %')+' (najwyżej dwa miejsca po przecinku).');document.getElementById(id).setAttribute('aria-invalid','true');return null}
  return r.v};
 const three=!!document.querySelector('.lab[data-three]');
 for(const [id,n,opt] of [['m1','Odczyt A',false],['m2','Odczyt B',false],['m3','Odczyt C',!three]]){const v=read(id,n,opt,0.01,99.99);if(v!=null)vals.push(v)}
 const u=read('mu','Niepewność miernika',false,0,5),l=read('ml','Granica odbiorcy',true,0.01,99.99);
 if(errs.length){out.className='result y';out.innerHTML='<b>Sprawdź pola.</b><br>'+errs.join('<br>');return}
 const H=vals.map(v=>Math.round(v*100)),mean=H.reduce((a,b)=>a+b,0)/H.length/100,range=(Math.max(...H)-Math.min(...H))/100;
 const typ=vals.some(v=>v<5||v>40)?'<br>Uwaga: odczyt poza typowym zakresem mierników ziarna (ok. 5–40%). Sprawdź jednostkę i ustawiony gatunek.':'';
 let cls='',lim='';
 if(l!=null){if(mean+u<=l){cls='g';lim='Średnia razem z niepewnością miernika ('+fmt(mean)+' + '+fmt(u)+') nie przekracza wpisanej granicy '+fmt(l)+'%.'}else if(mean-u>l){cls='r';lim='Średnia przekracza wpisaną granicę '+fmt(l)+'% nawet po odjęciu niepewności miernika.'}else{cls='y';lim='Granica '+fmt(l)+'% leży w przedziale niepewności wokół średniej — ten pomiar jej nie rozstrzyga.'}}
 const spread=range<=2*u?'Rozstęp '+fmt(range)+' p.p. mieści się w niepewności samego miernika (±'+fmt(u)+' p.p.). Różnice między odczytami mogą pochodzić z urządzenia, nie z ziarna.':'Rozstęp '+fmt(range)+' p.p. jest większy niż niepewność miernika (±'+fmt(u)+' p.p.). Próbki naprawdę się różnią — sprawdź, skąd pochodziła każda z nich.';
 out.className='result '+cls;
 out.innerHTML='<dl class="labout"><div><dt>Średnia</dt><dd>'+fmt(mean)+'%</dd></div><div><dt>Rozstęp</dt><dd>'+fmt(range)+' p.p.</dd></div><div><dt>Niepewność miernika</dt><dd>±'+fmt(u)+' p.p.</dd></div><div><dt>Liczba próbek</dt><dd>'+vals.length+'</dd></div></dl><p>'+spread+'</p>'+(lim?'<p>'+lim+'</p>':'')+'<p><b>Pytanie przed decyzją:</b> jakie warunki podał odbiorca dla tej partii — gatunek, cel, temperaturę i czas przechowania? Zapisz je obok wyniku i zmierz kolejną próbkę z innego miejsca.</p>'+typ;
}
function example(){[['m1','14,0'],['m2','13,9'],['m3','14,1'],['mu','0,5'],['ml','14,5']].forEach(([i,v])=>document.getElementById(i).value=v);countM()}
function resetLab(){document.querySelectorAll('.lab input').forEach(x=>{x.value='';x.removeAttribute('aria-invalid')});const o=document.getElementById('out');o.className='result';o.textContent='Wpisz co najmniej dwa odczyty. Przecinek i kropka działają tak samo.'}
function initLab(){const L=document.querySelector('.lab');if(!L)return;document.getElementById('mcount').onclick=countM;document.getElementById('mex').onclick=example;document.getElementById('mreset').onclick=resetLab;L.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches('input')){e.preventDefault();countM()}})}

/* ---------- Ankieta (demo) ---------- */
const KLUCZ={ziarno:['Wykorzystano wszystkie główne części ziarna','/artykuly/etykieta'],gluten:['Nie','/artykuly/gluten'],masa:['Nie','/artykuly/pieczywo'],gmo:['Nie','/artykuly/gmo'],toksyny:['Nie','/artykuly/mykotoksyny']};
function surveyForm(){
 return '<form class="calc survey" id="survey" novalidate aria-labelledby="sv-h"><h2 class="serif" id="sv-h">Ankieta · wersja demonstracyjna</h2><p class="hint">Nie zapisujemy odpowiedzi ani danych osobowych. Po wysłaniu zobaczysz podsumowanie, a przycisk „Wypełnij od nowa” wyczyści formularz.</p>'
  +Q.map((q,i)=>'<fieldset class="question" data-q="'+q.id+'" data-typ="'+q.typ+'"><legend>'+(i+1)+'. '+q.pytanie+(q.typ==='do dwóch'?' <small>(wybierz najwyżej dwie)</small>':'')+'</legend>'+q.odpowiedzi.map((a,k)=>'<label><input type="'+(q.typ==='jedna'?'radio':'checkbox')+'" name="'+q.id+'" value="'+esc(a)+'"> '+a+'</label>').join('')+'<p class="qerr" hidden></p></fieldset>').join('')
  +'<div class="buttons"><button class="btn green" type="submit">Wyślij odpowiedzi (demo)</button></div></form><div id="survey-out" class="result" role="status" aria-live="polite" hidden></div>';
}
function initSurvey(){
 const f=document.getElementById('survey');if(!f)return;const out=document.getElementById('survey-out');
 f.addEventListener('change',e=>{const fs=e.target.closest('fieldset');if(fs?.dataset.typ==='do dwóch'){const on=fs.querySelectorAll('input:checked');fs.querySelectorAll('input').forEach(x=>x.disabled=on.length>=2&&!x.checked)}});
 f.addEventListener('submit',e=>{e.preventDefault();let first=null;const ans={};
  f.querySelectorAll('fieldset').forEach(fs=>{const on=[...fs.querySelectorAll('input:checked')].map(x=>x.value),err=fs.querySelector('.qerr');ans[fs.dataset.q]=on;if(!on.length){err.hidden=false;err.textContent='Wybierz odpowiedź (możesz wskazać „Nie wiem” lub „Trudno powiedzieć”).';first=first||fs}else err.hidden=true});
  if(first){first.querySelector('input').focus();return}
  const fb=Object.entries(KLUCZ).map(([k,[ok,p]])=>{const q=Q.find(x=>x.id===k),mine=ans[k][0];return '<li><b>'+q.pytanie+'</b><br>Twoja odpowiedź: '+esc(mine)+'. Materiały kampanii: '+ok+'. '+link(p,'Przeczytaj artykuł →')+'</li>'}).join('');
  f.hidden=true;out.hidden=false;out.className='result g';
  out.innerHTML='<h2 class="serif" tabindex="-1">Dziękujemy. To była wersja demonstracyjna.</h2><p>Odpowiedzi nie zostały zapisane ani wysłane. W kampanii o upominku dla pierwszych 100 osób zdecyduje kolejność poprawnie zakończonych ankiet; dane do wysyłki będą zbierane osobno, po akceptacji regulaminu. W demo nic nie rezerwujemy.</p><p>Poprawność odpowiedzi nie wpływa na upominek. Dla ciekawości:</p><ul class="fb">'+fb+'</ul><div class="buttons"><button type="button" class="btn" id="survey-reset">Wypełnij od nowa</button></div>';
  out.querySelector('h2').focus();
  document.getElementById('survey-reset').onclick=()=>{f.reset();f.querySelectorAll('input').forEach(x=>x.disabled=false);f.querySelectorAll('.qerr').forEach(x=>x.hidden=true);out.hidden=true;f.hidden=false;f.querySelector('input').focus()};
 });
}

/* ---------- Konkurs: próbne zgłoszenie (demo) ---------- */
function contestForm(){
 return '<form class="calc contest" id="contest" novalidate aria-labelledby="ct-h"><h2 class="serif" id="ct-h">Próbne zgłoszenie pomysłu · demo</h2><p class="hint">Przetestuj ścieżkę zgłoszenia. Nie podawaj nazwisk ani danych kontaktowych — w wersji demonstracyjnej nic nie zapisujemy. Regulamin i termin naboru opublikuje organizator.</p>'
  +'<label>Robocza nazwa zespołu (bez nazwisk)<input id="ct-name" maxlength="60" autocomplete="off" placeholder="np. Zespół „Sortownik”"></label>'
  +'<label>Jaki problem rozwiązujecie?<textarea id="ct-problem" rows="3" maxlength="600" placeholder="Co spowalnia pobieranie próbek, utrudnia segregację ziarna albo powoduje straty?"></textarea></label>'
  +'<label>Jak zadziała rozwiązanie?<textarea id="ct-idea" rows="3" maxlength="600"></textarea></label>'
  +'<label>Po czym ocenicie rezultat?<textarea id="ct-check" rows="2" maxlength="400"></textarea></label>'
  +'<label class="check"><input type="checkbox" id="ct-tutor"> Pomysł omówiliśmy z opiekunem w szkole.</label>'
  +'<p class="qerr" id="ct-err" hidden></p><div class="buttons"><button class="btn green" type="submit">Sprawdź zgłoszenie (demo)</button></div></form><div id="contest-out" class="result" role="status" aria-live="polite" hidden></div>';
}
function initContest(){
 const f=document.getElementById('contest');if(!f)return;const out=document.getElementById('contest-out'),err=document.getElementById('ct-err');
 f.addEventListener('submit',e=>{e.preventDefault();const v=id=>document.getElementById(id).value.trim();const miss=[];
  if(v('ct-name').length<3)miss.push('nazwa zespołu (min. 3 znaki)');if(v('ct-problem').length<20)miss.push('opis problemu (min. 20 znaków)');if(v('ct-idea').length<20)miss.push('opis rozwiązania (min. 20 znaków)');if(v('ct-check').length<10)miss.push('sposób oceny (min. 10 znaków)');if(!document.getElementById('ct-tutor').checked)miss.push('potwierdzenie rozmowy z opiekunem');
  if(/@|\b\d{9}\b|\+48/.test(v('ct-name')+v('ct-problem')+v('ct-idea')+v('ct-check')))miss.push('usuń adres e-mail lub numer telefonu — w demo nie podajemy danych kontaktowych');
  if(miss.length){err.hidden=false;err.textContent='Uzupełnij: '+miss.join(', ')+'.';err.focus?.();return}
  err.hidden=true;f.hidden=true;out.hidden=false;out.className='result g';
  out.innerHTML='<h2 class="serif" tabindex="-1">Tak wyglądałoby potwierdzenie zgłoszenia</h2><dl class="labout"><div><dt>Zespół</dt><dd>'+esc(v('ct-name'))+'</dd></div><div><dt>Problem</dt><dd>'+esc(v('ct-problem'))+'</dd></div><div><dt>Rozwiązanie</dt><dd>'+esc(v('ct-idea'))+'</dd></div><div><dt>Ocena rezultatu</dt><dd>'+esc(v('ct-check'))+'</dd></div></dl><p>Wersja demonstracyjna: zgłoszenie nie zostało zapisane ani wysłane. W kampanii zgłoszenie złoży szkoła według regulaminu organizatora.</p><div class="buttons"><button type="button" class="btn" id="contest-reset">Zacznij od nowa</button></div>';
  out.querySelector('h2').focus();
  document.getElementById('contest-reset').onclick=()=>{f.reset();out.hidden=true;f.hidden=false;document.getElementById('ct-name').focus()};
 });
}

/* ---------- Baza odpowiedzi (nie AI) ---------- */
function askBox(){
 return '<section class="calc ask" aria-labelledby="ask-h"><h2 class="serif" id="ask-h">Baza odpowiedzi</h2><p class="hint">To wyszukiwarka sprawdzonych odpowiedzi redakcji, nie czat AI. Każda odpowiedź prowadzi do strony, z której pochodzi.</p><form id="askf" role="search"><label for="askq">Twoje pytanie</label><div class="askrow"><input id="askq" autocomplete="off" placeholder="np. Czy orkisz ma gluten?"><button class="btn green" type="submit">Szukaj</button></div></form><div id="ask-out" role="status" aria-live="polite"></div><details class="question"><summary>Wszystkie pytania w bazie ('+F.length+')</summary><ul class="asklist">'+F.map(f=>'<li><button type="button" class="plainlink" data-q="'+esc(f.q)+'">'+f.q+'</button></li>').join('')+'</ul></details></section>';
}
function answerFor(q){
 const stop=new Set(['czy','co','jak','ile','to','i','w','na','z','do','sie','po','o','a','ma','jest','mozna','moge','jaki','jaka','jakie','dla','od','przy']);
 const words=plNorm(q).split(/[^a-z0-9]+/).filter(w=>w.length>1&&!stop.has(w));
 let best=null,score=0;
 for(const f of F){const hay=plNorm(f.q+' '+f.a);let s=0;for(const w of words){if(hay.includes(w))s+=w.length>3?2:1;else if(w.length>4&&hay.includes(w.slice(0,w.length-2)))s+=1}if(plNorm(f.q).includes(plNorm(q).trim()))s+=5;if(s>score){score=s;best=f}}
 return score>=2?best:null;
}
function showAnswer(q){
 const out=document.getElementById('ask-out'),f=answerFor(q);
 out.innerHTML=f?'<div class="answer"><p class="aq">'+esc(q)+'</p><p><b>'+f.q+'</b><br>'+f.a+'</p><p>Źródło: '+link(f.path,named(f.path)+' →')+'</p></div>':'<div class="answer"><p class="aq">'+esc(q)+'</p><p>W materiałach kampanii nie ma jeszcze potwierdzonej odpowiedzi na to pytanie. Sprawdź <a href="/artykuly">artykuły eksperckie</a> albo <a href="mailto:zkzmw@zmw.pl?subject='+encodeURIComponent('Pytanie ze strony Polskie zboża na wagę złota')+'">zapytaj organizatora</a>. Nie podawaj w pytaniu danych do wysyłki nagrody.</p></div>';
}
function initAsk(){
 const f=document.getElementById('askf');if(!f)return;
 f.addEventListener('submit',e=>{e.preventDefault();const q=document.getElementById('askq').value.trim();if(q)showAnswer(q)});
 document.querySelector('.asklist').addEventListener('click',e=>{const b=e.target.closest('[data-q]');if(!b)return;document.getElementById('askq').value=b.dataset.q;showAnswer(b.dataset.q);document.getElementById('ask-out').scrollIntoView({block:'nearest'})});
}

/* ---------- Przepisy: filtr składnika ---------- */
function recipeFilter(){
 const cur=query().get('zboze')||'';
 const opts=[['','Wszystkie'],['owies','Owies'],['pszenica','Pszenica i orkisz'],['zyto','Żyto']];
 return '<div class="chips recipechips" role="group" aria-label="Filtruj przepisy według zboża">'+opts.map(([v,l])=>'<button type="button" class="chip" data-f="'+v+'" aria-pressed="'+(v===cur)+'">'+l+'</button>').join('')+'</div><p class="hint" id="rcount" aria-live="polite"></p>'+(O['extra-stol-6-potraw']?'<figure class="rall" id="rall">'+pic('extra-stol-6-potraw','','',{sizes:'(max-width: 1250px) 92vw, 1150px'})+'<figcaption>'+esc(O['extra-stol-6-potraw'].opis||'Wszystkie przepisy na jednym stole')+'</figcaption></figure>':'');
}
function applyRecipeFilter(v){
 const items=[...document.querySelectorAll('#related a[data-tags]')];let n=0;
 items.forEach(a=>{const on=!v||a.dataset.tags.split(' ').includes(v);a.hidden=!on;if(on)n++});
 document.querySelectorAll('.recipechips .chip').forEach(c=>c.setAttribute('aria-pressed',String(c.dataset.f===v)));
 const c=document.getElementById('rcount');if(c)c.textContent=v?'Pokazano '+n+' z '+items.length+' przepisów.':'Wszystkie przepisy: '+items.length+'.';
 const ra=document.getElementById('rall');if(ra)ra.hidden=!!v;
 const u='/przepisy'+(v?'?zboze='+v:'');if(location.pathname+location.search!==u)history.replaceState(history.state,'',u);
}
function initRecipes(){const box=document.querySelector('.recipechips');if(!box)return;box.addEventListener('click',e=>{const c=e.target.closest('.chip');if(c)applyRecipeFilter(c.dataset.f)});applyRecipeFilter(query().get('zboze')||'')}

/* ---------- Lekcja dla klasy (A4) ---------- */
function lessonCard(){
 const key=['zyto','pszenica','jeczmien'].map(s=>{const p=page['/atlas/'+s];return '<li><b>'+p.title+'</b> — kłos: '+secOf(p,'Na roślinie')+' Ziarniak: '+secOf(p,'Ziarniak z bliska')+'</li>'}).join('');
 return '<section class="printcard" aria-labelledby="card-h"><h2 id="card-h">Karta lekcji · 3 próbki · 45 minut</h2><table class="cardtable"><thead><tr><th>Próbka</th><th>Cecha kłosa</th><th>Cecha ziarniaka</th><th>Odczyt wilgotności (%)</th><th>Przypuszczenie</th><th>Potwierdzona nazwa</th></tr></thead><tbody>'+['A','B','C'].map(x=>'<tr><th>'+x+'</th><td></td><td></td><td></td><td></td><td></td></tr>').join('')+'</tbody></table><p>Średnia z trzech odczytów: ______ %  Rozstęp: ______ p.p.  Niepewność miernika (z instrukcji): ± ______ p.p.</p><p>Jedno uzasadnienie: „Widzimy…, zmierzyliśmy…, musielibyśmy jeszcze sprawdzić…” ____________________________</p><details class="teacherkey" open><summary>Klucz dla nauczyciela</summary><ul>'+key+'</ul><p>Przykład obliczeń: 14,0 / 13,9 / 14,1% → średnia 14,0%, rozstęp 0,2 p.p. Przy niepewności miernika ±0,5 p.p. rozrzut mieści się w niepewności urządzenia. Uczniowie nie wydają decyzji o partii — formułują pytanie o warunki odbiorcy i planują kolejną próbkę.</p></details><div class="buttons noprint"><button type="button" class="btn green" onclick="print()">Drukuj kartę (A4)</button><a class="btn" href="/pomiar/porownaj">Otwórz pracownię pomiaru</a></div></section>';
}

/* ---------- Karty modułów (wejścia z rozdziałów) ---------- */
const MODULY={'/kampania':[['/pomiar','Porównaj wyniki pomiarów'],['/artykuly','Czytaj artykuły eksperckie'],['/kampania/czytaj','Poznaj cele kampanii']],
 '/ludzie':[['/dla-szkol','Otwórz lekcję dla klasy'],['/konkurs','Poznaj zadanie konkursowe']],
 '/co':[['/atlas/porownaj','Porównaj gatunki w atlasie'],['/ciekawostki','Odkryj ciekawostki rolnicze']],
 '/jak':[['/artykuly/etykieta','Przeczytaj etykietę z ekspertem'],['/przepisy','Gotuj z pełnego ziarna'],['/ankieta','Wypełnij ankietę z nagrodami']],
 '/dolacz':[['/konkurs','Poznaj zadanie konkursowe'],['/dla-szkol','Weź materiał na lekcję'],['/ankieta','Wypełnij ankietę z nagrodami']]};
const MODUL_KADR={'/przepisy':'extra-skladniki','/ciekawostki':'extra-plewka','/dla-szkol':'extra-trzy-probki','/konkurs':'extra-zespol-prototyp'};
function moduleCards(base,self){
 const list=(MODULY[base]||[]).filter(([p])=>p!==self);if(!list.length)return '';
 return '<nav class="modcards" aria-label="Dokąd dalej">'+list.map(([p,t])=>{const n=O[MODUL_KADR[p]]?MODUL_KADR[p]:KADR[p];return '<a href="'+p+'">'+(n?pic(n,'','',{decor:true,sizes:'(max-width: 760px) 92vw, 30vw'}):'')+'<span>'+t+' ↗︎</span></a>'}).join('')+'</nav>';
}

/* ---------- Kadry uzupełniające (extra-* z manifestu, tylko gotowe) ---------- */
function extrasFor(path){
 const E=window.DANE.extras||{},reading=path.endsWith('/czytaj'),base=reading?path.slice(0,-7):path;
 const list=[...(E[path]||[]),...(reading&&base!==path?(E[base]||[]):[])].filter(n=>O[n]&&n!=='extra-stol-6-potraw');
 if(!list.length)return '';
 return '<div class="extras">'+list.map(n=>'<figure>'+pic(n,'','',{sizes:'(max-width: 760px) 92vw, 45vw'})+'<figcaption>'+esc(O[n].opis||O[n].alt)+'</figcaption></figure>').join('')+'</div>';
}

/* ---------- Wersja do czytania: indeks /czytaj ---------- */
function readingIndex(){
 const items=[['/kampania/czytaj','Dlaczego?','O kampanii'],['/ludzie/czytaj','Kto?','Ludzie i szkoły'],['/co/czytaj','Co?','Galeria i atlas'],['/jak/czytaj','Jak?','Film, etykieta i przepisy'],['/dolacz/czytaj','Dołącz','Konkurs, ankieta i kontakt']];
 return '<article class="inner"><p class="topline">Wersja do czytania</p><h1>Czytanki kampanii</h1><p class="lead">Ta sama opowieść co na stronie głównej, bez ruchu i przewijania w bok. Wybierz rozdział.</p><ol class="readlist">'+items.map(([p,a,b],i)=>'<li><a href="'+p+'"><small>0'+(i+1)+'</small><strong>'+a+'</strong><span>'+b+' ↗︎</span></a></li>').join('')+'</ol><nav class="related">'+link('/','Wróć do opowieści')+link('/artykuly','Artykuły eksperckie')+link('/przepisy','Przepisy z pełnego ziarna')+'</nav></article>';
}
function notFound(path){
 return '<article class="inner"><p class="topline">Polskie zboża na wagę złota</p><h1>Nie ma takiej strony</h1><p class="lead">Adres '+esc(path)+' nie prowadzi do żadnej strony serwisu.</p><nav class="related">'+link('/','Strona główna')+link('/atlas','Atlas zbóż')+link('/artykuly','Artykuły eksperckie')+link('/przepisy','Przepisy')+'</nav></article>';
}

/* ---------- Strona wiedzy ---------- */
function renderKnowledge(path){
 if(path==='/czytaj'){paper.innerHTML=readingIndex();return}
 if(!known(path)){paper.innerHTML=notFound(path);return}
 const reading=path.endsWith('/czytaj'),base=reading?path.slice(0,-7):path,own=page[path];
 if(base==='/dolacz'||base==='/kontakt'){paper.innerHTML='<article class="inner">'+contactEnd(false,base==='/kontakt')+'</article>';return}
 const pb=page[base]||page['/'],p=own||pb;
 const sections=(own&&own.sections.length?own.sections:pb.sections).slice();
 let extra='',after='';
 const ci=['/kampania','/ludzie','/co','/jak'].indexOf(base);
 if(base==='/co')extra='<div class="buttons" style="margin:22px 0">'+btn('/atlas','Otwórz atlas zbóż →','green')+btn('/atlas/porownaj','Porównaj gatunki')+'</div>'+galleryGrid();
 if(base==='/galeria')extra=galleryGrid();
 if(base==='/jak')extra=filmBlock();
 if(path==='/przepisy')extra=filmBlock()+recipeFilter();
 if(path==='/pomiar')extra=calc(false);
 if(path==='/pomiar/porownaj')extra=calc(true).replace('<section class="calc lab"','<section class="calc lab" data-three');
 if(path==='/atlas/porownaj')extra=compareTool();
 if(path==='/kalendarz')extra='<div class="tbl"><table><thead><tr><th>Gatunek</th><th>Siew</th><th>Zbiór</th></tr></thead><tbody>'+P.filter(x=>x.detailPhoto).map(x=>'<tr><th>'+link(x.path,x.title)+'</th><td>'+secOf(x,'Kiedy siać')+'</td><td>'+secOf(x,'Kiedy zbierać')+'</td></tr>').join('')+'</tbody></table></div>';
 if(path==='/ankieta')extra=surveyForm();
 if(path==='/zapytaj')extra=askBox();
 if(path==='/konkurs')extra='<p class="calc"><b>Przed otwarciem naboru</b><br>Regulamin i termin naboru opublikuje organizator. Już teraz możecie przygotować opis pomysłu.</p>'+contestForm();
 if(path==='/dla-szkol')after=lessonCard();
 if(path==='/atlas')extra='<label class="searchlabel">Znajdź gatunek<input class="search" oninput="filterAtlas(this.value)" placeholder="np. żyto"></label><p>'+btn('/atlas/porownaj','Porównaj dwa gatunki →','green')+'</p>';
 if(base==='/kampania'&&reading)sections.push({h:'Jak narodził się znak',text:ZNAK_HISTORIA});
 if(path.startsWith('/atlas/')&&ATLAS.includes(path.split('/')[2]))after='<p>'+btn('/atlas/porownaj?a='+path.split('/')[2],'Porównaj z innym gatunkiem →','green')+'</p>';
 const directory=['/atlas','/artykuly','/przepisy'].includes(path);
 const links=()=>{
  if(path==='/artykuly')return thumbIndex(p.links.filter(x=>x.startsWith('/artykuly/')),'Artykuły eksperckie')+'<div class="related">'+link('/ciekawostki','Ciekawostki o rolnictwie')+link('/atlas','Atlas zbóż')+'</div>';
  if(path==='/atlas')return thumbIndex(p.links.filter(x=>/^\/atlas\/[a-z-]+$/.test(x)&&x!=='/atlas/porownaj'),'Gatunki w atlasie','articleIndex atlasIndex')+'<div class="related">'+p.links.filter(x=>!x.startsWith('/atlas/')||x==='/atlas/porownaj').map(x=>link(x,(page[x]?.title||x)+'　↗︎')).join('')+'</div>';
  if(path==='/przepisy')return thumbIndex(p.links.filter(x=>x.startsWith('/przepisy/')),'Przepisy','articleIndex recipeIndex')+'<div class="related">'+p.links.filter(x=>!x.startsWith('/przepisy/')).map(x=>link(x,(page[x]?.title||x)+'　↗︎')).join('')+'</div>';
  return '<nav id="related" class="related" aria-label="Dalej">'+(reading?link(base,'Wróć do opowieści: '+(pb.title||'')+'　↗︎'):'')+p.links.map(x=>link(x,(page[x]?.title||x)+'　↗︎')).join('')+'</nav>'};
 const body=sections.map(v=>sec(v.h,v.text)).join('')+(ci>=0&&reading?literaryStrip(ci):'');
 const group=(path.split('/')[1]||'');const par='/'+group;const bread=link('/','Strona główna')+(par!==path&&page[par]?'　/　'+link(par,page[par].title):'');
 const top=p.detailPhoto||group==='atlas'?'Atlas polskich zbóż':group==='artykuly'?'Wiedza o ziarnie':group==='przepisy'?'Kuchnia pełnego ziarna':group==='pomiar'?'Pracownia pomiaru':reading?'Wersja do czytania':'Polskie zboża na wagę złota';
 const toolFirst=['/atlas/porownaj','/pomiar','/pomiar/porownaj','/ankieta','/zapytaj'].includes(path);
 paper.innerHTML='<article class="inner"><div class="bread">'+bread+'</div><p class="topline">'+top+'</p><h1>'+p.title+'</h1><p class="lead">'+p.lead+'</p>'+(toolFirst?extra+leadFor(path,p):leadFor(path,p)+extra)+(directory?links():'')+'<div class="bodytext">'+body+'</div>'+extrasFor(path)+(reading&&MODULY[base]?moduleCards(base,path):'')+after+(!directory?links():'')+srcList(p)+'</article>';
 initLab();initSurvey();initContest();initAsk();initRecipes();if(path==='/atlas/porownaj')initCompare();
}
function filterAtlas(t){const n=plNorm(t);document.querySelectorAll('#related a').forEach(a=>{a.hidden=!plNorm(a.textContent).includes(n)})}

// Film o narodzinach znaku (osobny materiał, nie mylić z »Od ziarna do chleba«): w oknie #znak, uruchamia go użytkownik.
document.addEventListener('click',e=>{const z=e.target.closest?.('[data-znak]');if(!z)return;const d=document.getElementById('znak');if(d&&!d.open)d.showModal();if(z.dataset.znak==='film'){const v=document.getElementById('film-znak');if(v){v.muted=false;const p=v.play();if(p&&p.catch)p.catch(()=>{})}}});
document.addEventListener('close',e=>{if(e.target.id==='znak')document.getElementById('film-znak')?.pause()},true);
