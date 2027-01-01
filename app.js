c t={
r:{
n:"Проекты",
n:"Обо мне",
n:"Контакты",
e:"Независимый разработчик",
h:"Создаю",
t:"цифровые вещи.",
l:"Разрабатываю приложения, инструменты и небольшие эксперименты. Люблю превращать идеи в работающие продукты — от первых строк кода до готового интерфейса.",
e:"Смотреть проекты",
g:"Профиль GitHub",
a:"BUILDING",
c:"Код. Идеи. Эксперименты.",
r:"Репозитории",
f:"Подписчики",
f:"Подписки",
s:"Звёзды",
p:"Избранные проекты",
p:"Данные загружаются с GitHub API",
a:"Немного обо мне",
a:"Разработка через эксперименты",
a:"Я независимый разработчик, которому интересно создавать полезные цифровые продукты. Работаю над веб-приложениями, Android-инструментами, автоматизацией и ботами. Предпочитаю практический подход: собрать прототип, проверить идею и постепенно улучшать результат.",
s:"Основные направления",
c:"Есть идея? Давай обсудим.",
c:"Открыт к интересным проектам, экспериментам и сотрудничеству.",
f:"Обновляется автоматически через GitHub API"}
,
e:{
n:"Projects",
n:"About",
n:"Contact",
e:"Independent developer",
h:"Building",
t:"digital things.",
l:"I build apps, tools and small experiments. I enjoy turning ideas into working products — from the first lines of code to a polished interface.",
e:"Explore projects",
g:"GitHub profile",
a:"BUILDING",
c:"Code. Ideas. Experiments.",
r:"Repositories",
f:"Followers",
f:"Following",
s:"Stars",
p:"Featured projects",
p:"Live data from GitHub API",
a:"A little about me",
a:"Building through experiments",
a:"I'm an independent developer building Android apps, web tools and experimental projects while exploring systems development and game technology. My approach is practical: create a working foundation, test the idea and improve it step by step.",
s:"Main interests",
c:"Have an idea? Let's talk.",
c:"Open to interesting projects, experiments and collaboration.",
f:"Automatically updated via GitHub API"}
}
;
l t="system";
c t=d.g("themeBtn");
c t=w.m("(prefers-color-scheme: dark)");
f a(){
c d=t==="dark"||(t==="system"&&t.m);
d.d.d.t=d?"dark":"light";
d.q('meta[name="theme-color"]').c=d?"#111318":"#f8f7ff";
t.t=t==="system"?"◐":d?"☾":"☀";
t.s("aria-label",
t==="system"?"Theme: system":d?"Theme: dark":"Theme: light")}
t.a("click",
()=>{
t=t==="system"?"dark":t==="dark"?"light":"system";
a()}
);
i(t.a)t.a("change",
()=>{
i(t==="system")a()}
);
a();
d.g("projectSearch").a("input",
()=>r(w.r||[]));
d.g("backToTop").a("click",
()=>w.s({
t:0,
b:m("(prefers-reduced-motion: reduce)").m?"auto":"smooth"}
));
w.a("scroll",
()=>d.g("backToTop").c.t("visible",
w.s>450),
{
p:t}
);
l l="ru";
d.g("langBtn").o=()=>{
l=l==="ru"?"en":"ru";
d.d.l=l;
d.g("langBtn").t=l==="ru"?"EN":"RU";
d.q("[data-i]").f(e=>{
c k=e.d.i;
i(t[l][k])e.t=t[l][k]}
);
r(w.r||[])}
;
c f=["SuyzissGram",
"Nexora-suyzissfeed",
"SuyzissMusic",
"SuyzissMOS",
"QuickDock",
"mobile-counter-strike-"];
c d={
S:{
r:"Android-проект с собственным интерфейсом общения и профилем.",
e:"An Android project exploring its own messaging interface and profile experience."}
,
"Nexora-suyzissfeed":{
r:"Эксперимент с социальной лентой, профилями и взаимодействием.",
e:"A social-feed experiment with profiles and interaction."}
,
S:{
r:"Музыкальный плеер для локальной медиатеки и повседневного прослушивания.",
e:"A music player for a local media library and everyday listening."}
,
S:{
r:"Эксперимент по созданию собственной операционной системы.",
e:"An experiment in building an original operating system."}
,
Q:{
r:"Инструмент для быстрого доступа к приложениям и действиям.",
e:"A utility for quick access to apps and actions."}
,
"mobile-counter-strike-":{
r:"Мобильный игровой прототип на Unity с сенсорным управлением.",
e:"A Unity mobile game prototype with touch controls."}
}
;
f r(r){
c g=d.g("projectsGrid");
c q=(d.g("projectSearch").v||"").t().t();
c m=n M(r.m(r=>[r.n,
r]));
c c=f.m(n=>m.g(n)).f(B).f(r=>(r.n+" "+(r.l||"")+" "+(r.d||"")+" "+((d[r.n]||{
}
)[l]||"")).t().i(q)).s(0,
6);
d.g("projectResultCount").t=(l==="ru"?"Найдено: ":"Found: ")+c.l;
i(!c.l){
g.i=q?("<div class=\"loading\">"+(l==="ru"?"Ничего не найдено. Измените запрос.":"No projects found. Try another search.")+"</div>"):"<div class=\"loading\">"+(l==="ru"?"Избранные проекты пока не найдены.":"No featured projects found.")+"</div>";
r}
g.i=c.m((r,
i)=>{
c d=d[r.n]||{
r:r.d||"Открытый проект и эксперимент.",
e:r.d||"An open project and experiment."}
;
c d=t d==="string"?d:d[l];
c s=["✳",
"⌘",
"▧",
"◈",
"⌬",
"⌁"][i];
r '<a class="project" href="'+e(r.h)+'" target="_blank" rel="noreferrer"><div class="projecttop"><span class="projecticon">'+s+'</span><span class="repo">'+e(r.n)+'</span></div><h3>'+e(r.n)+'</h3><p>'+e(d||"")+'</p><div class="projectfoot"><span class="langtag">'+e(r.l||"Project")+'</span><span>★ '+N(r.s||0)+' &nbsp;⑂ '+N(r.f||0)+'</span><span class="arrow">↗</span></div></a>'}
).j("")}
f e(s){
r S(s).r(/[&<>"']/g,
c=>({
"&":"&amp;",
"<":"&lt;",
">":"&gt;",
'"':"&quot;",
"'":"&#39;"}
[c]))}
a f l(){
t{
c c=n A();
c t=s(()=>c.a(),
9000);
l u,
r;
t{
[u,
r]=a P.a([f("https://api.github.com/users/suyziss",
{
s:c.s,
h:{
A:"application/vnd.github+json"}
}
),
f("https://api.github.com/users/suyziss/repos?per_page=100&sort=updated",
{
s:c.s,
h:{
A:"application/vnd.github+json"}
}
)])}
f{
c(t)}
i(!u.o||!r.o)t E("API");
c u=a u.j(),
r=a r.j();
w.r=r.f(r=>!r.f);
d.g("repoCount").t=u.p;
d.g("followers").t=u.f;
d.g("following").t=u.f;
d.g("stars").t=w.r.r((n,
r)=>n+r.s,
0);
r(w.r)}
c(e){
d.g("projectsGrid").i='<div class="loading">Не удалось загрузить данные GitHub. Проверьте подключение к интернету.</div>';
}
}

d.g("year").t=n D().g();
l();
