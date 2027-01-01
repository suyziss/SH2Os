const translations={
ru:{
navProjects:"Проекты",
navAbout:"Обо мне",
navContact:"Контакты",
eyebrow:"Независимый разработчик",
hello:"Создаю",
things:"цифровые вещи.",
lead:"Разрабатываю приложения, инструменты и небольшие эксперименты. Люблю превращать идеи в работающие продукты — от первых строк кода до готового интерфейса.",
explore:"Смотреть проекты",
githubProfile:"Профиль GitHub",
available:"BUILDING",
cardcaption:"Код. Идеи. Эксперименты.",
repositories:"Репозитории",
followersLabel:"Подписчики",
followingLabel:"Подписки",
starsLabel:"Звёзды",
projectsTitle:"Избранные проекты",
projectsNote:"Данные загружаются с GitHub API",
aboutTitle:"Немного обо мне",
aboutHeading:"Разработка через эксперименты",
aboutText:"Я независимый разработчик, которому интересно создавать полезные цифровые продукты. Работаю над веб-приложениями, Android-инструментами, автоматизацией и ботами. Предпочитаю практический подход: собрать прототип, проверить идею и постепенно улучшать результат.",
stackHeading:"Основные направления",
contactTitle:"Есть идея? Давай обсудим.",
contactText:"Открыт к интересным проектам, экспериментам и сотрудничеству.",
footer:"Обновляется автоматически через GitHub API"}
,
en:{
navProjects:"Projects",
navAbout:"About",
navContact:"Contact",
eyebrow:"Independent developer",
hello:"Building",
things:"digital things.",
lead:"I build apps, tools and small experiments. I enjoy turning ideas into working products — from the first lines of code to a polished interface.",
explore:"Explore projects",
githubProfile:"GitHub profile",
available:"BUILDING",
cardcaption:"Code. Ideas. Experiments.",
repositories:"Repositories",
followersLabel:"Followers",
followingLabel:"Following",
starsLabel:"Stars",
projectsTitle:"Featured projects",
projectsNote:"Live data from GitHub API",
aboutTitle:"A little about me",
aboutHeading:"Building through experiments",
aboutText:"I'm an independent developer building Android apps, web tools and experimental projects while exploring systems development and game technology. My approach is practical: create a working foundation, test the idea and improve it step by step.",
stackHeading:"Main interests",
contactTitle:"Have an idea? Let's talk.",
contactText:"Open to interesting projects, experiments and collaboration.",
footer:"Automatically updated via GitHub API"}
}
;
let themeMode="system";
const themeBtn=document.getElementById("themeBtn");
const themeQuery=window.matchMedia("(prefers-color-scheme: dark)");
function applyTheme(){
const dark=themeMode==="dark"||(themeMode==="system"&&themeQuery.matches);
document.documentElement.dataset.theme=dark?"dark":"light";
document.querySelector('meta[name="theme-color"]').content=dark?"#111318":"#f8f7ff";
themeBtn.textContent=themeMode==="system"?"◐":dark?"☾":"☀";
themeBtn.setAttribute("aria-label",
themeMode==="system"?"Theme: system":dark?"Theme: dark":"Theme: light")}
themeBtn.addEventListener("click",
()=>{
themeMode=themeMode==="system"?"dark":themeMode==="dark"?"light":"system";
applyTheme()}
);
if(themeQuery.addEventListener)themeQuery.addEventListener("change",
()=>{
if(themeMode==="system")applyTheme()}
);
applyTheme();
document.getElementById("projectSearch").addEventListener("input",
()=>renderProjects(window.repos||[]));
document.getElementById("backToTop").addEventListener("click",
()=>window.scrollTo({
top:0,
behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"}
));
window.addEventListener("scroll",
()=>document.getElementById("backToTop").classList.toggle("visible",
window.scrollY>450),
{
passive:true}
);
let lang="ru";
document.getElementById("langBtn").onclick=()=>{
lang=lang==="ru"?"en":"ru";
document.documentElement.lang=lang;
document.getElementById("langBtn").textContent=lang==="ru"?"EN":"RU";
document.querySelectorAll("[data-i]").forEach(el=>{
const k=el.dataset.i;
if(translations[lang][k])el.textContent=translations[lang][k]}
);
renderProjects(window.repos||[])}
;
const featured=["SuyzissGram",
"Nexora-suyzissfeed",
"SuyzissMusic",
"SuyzissMOS",
"QuickDock",
"mobile-counter-strike-"];
const descriptions={
SuyzissGram:{
ru:"Android-проект с собственным интерфейсом общения и профилем.",
en:"An Android project exploring its own messaging interface and profile experience."}
,
"Nexora-suyzissfeed":{
ru:"Эксперимент с социальной лентой, профилями и взаимодействием.",
en:"A social-feed experiment with profiles and interaction."}
,
SuyzissMusic:{
ru:"Музыкальный плеер для локальной медиатеки и повседневного прослушивания.",
en:"A music player for a local media library and everyday listening."}
,
SuyzissMOS:{
ru:"Эксперимент по созданию собственной операционной системы.",
en:"An experiment in building an original operating system."}
,
QuickDock:{
ru:"Инструмент для быстрого доступа к приложениям и действиям.",
en:"A utility for quick access to apps and actions."}
,
"mobile-counter-strike-":{
ru:"Мобильный игровой прототип на Unity с сенсорным управлением.",
en:"A Unity mobile game prototype with touch controls."}
}
;
function renderProjects(repos){
const grid=document.getElementById("projectsGrid");
const query=(document.getElementById("projectSearch").value||"").trim().toLowerCase();
const map=new Map(repos.map(r=>[r.name,
r]));
const chosen=featured.map(n=>map.get(n)).filter(Boolean).filter(r=>(r.name+" "+(r.language||"")+" "+(r.description||"")+" "+((descriptions[r.name]||{
}
)[lang]||"")).toLowerCase().includes(query)).slice(0,
6);
document.getElementById("projectResultCount").textContent=(lang==="ru"?"Найдено: ":"Found: ")+chosen.length;
if(!chosen.length){
grid.innerHTML=query?("<div class=\"loading\">"+(lang==="ru"?"Ничего не найдено. Измените запрос.":"No projects found. Try another search.")+"</div>"):"<div class=\"loading\">"+(lang==="ru"?"Избранные проекты пока не найдены.":"No featured projects found.")+"</div>";
return}
grid.innerHTML=chosen.map((r,
i)=>{
const d=descriptions[r.name]||{
ru:r.description||"Открытый проект и эксперимент.",
en:r.description||"An open project and experiment."}
;
const desc=typeof d==="string"?d:d[lang];
const symbol=["✳",
"⌘",
"▧",
"◈",
"⌬",
"⌁"][i];
return '<a class="project" href="'+escapeHtml(r.html_url)+'" target="_blank" rel="noreferrer"><div class="projecttop"><span class="projecticon">'+symbol+'</span><span class="repo">'+escapeHtml(r.name)+'</span></div><h3>'+escapeHtml(r.name)+'</h3><p>'+escapeHtml(desc||"")+'</p><div class="projectfoot"><span class="langtag">'+escapeHtml(r.language||"Project")+'</span><span>★ '+Number(r.stargazers_count||0)+' &nbsp;⑂ '+Number(r.forks_count||0)+'</span><span class="arrow">↗</span></div></a>'}
).join("")}
function escapeHtml(s){
return String(s).replace(REGEX_MARKER,
c=>({
"&":"&amp;",
"<":"&lt;",
">":"&gt;",
'"':"&quot;",
"'":"&#39;"}
[c]))}
async function load(){
try{
const controller=new AbortController();
const timeout=setTimeout(()=>controller.abort(),
9000);
let u,
rs;
try{
[u,
rs]=await Promise.all([fetch("https://api.github.com/users/suyziss",
{
signal:controller.signal,
headers:{
Accept:"application/vnd.github+json"}
}
),
fetch("https://api.github.com/users/suyziss/repos?per_page=100&sort=updated",
{
signal:controller.signal,
headers:{
Accept:"application/vnd.github+json"}
}
)])}
finally{
clearTimeout(timeout)}
if(!u.ok||!rs.ok)throw Error("API");
const user=await u.json(),
repos=await rs.json();
window.repos=repos.filter(r=>!r.fork);
document.getElementById("repoCount").textContent=user.public_repos;
document.getElementById("followers").textContent=user.followers;
document.getElementById("following").textContent=user.following;
document.getElementById("stars").textContent=window.repos.reduce((n,
r)=>n+r.stargazers_count,
0);
renderProjects(window.repos)}
catch(e){
document.getElementById("projectsGrid").innerHTML='<div class="loading">Не удалось загрузить данные GitHub. Проверьте подключение к интернету.</div>';
}
}

document.getElementById("year").textContent=new Date().getFullYear();
load();
