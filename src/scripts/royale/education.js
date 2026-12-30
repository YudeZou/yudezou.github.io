import { $, files, zh, syncSky } from "./home.js";
import balloonPreview from "../../assets/role-previews/balloon.webp?url";
const academicSource = [
  { title: "Shenzhen University", dates: "[2021.09 - 2025.06], [Guangdong, China]" },
  { title: "Shanghai Jiao Tong University", dates: "[Ph.D. Candidate from 2025'Fall], [Shanghai, China]" },
];
function mountEducation(host, key, { cn, files, state }) {
  const t = (en, zh) => (cn ? zh : en),
    model = { reverse: state?.reverse || false };
  const data = [
    {
      id: 0,
      seal: "eduSZU",
      title: t(academicSource[0].title, "深圳大学"),
      city: t("Shenzhen", "深圳"),
      loc: t("Shenzhen, Guangdong, China", "中国 · 广东深圳"),
      degree: t("B.Eng. in Computer Science and Technology", "计算机科学与技术 · 工学学士"),
      since: t("Sep 2021", "2021.09"),
      until: t("Jun 2025", "2025.06"),
      guide: "Ruizhen Hu",
      guideURL: "https://csse.szu.edu.cn/staff/ruizhenhu/",
    },
    {
      id: 1,
      seal: "eduSJTU",
      title: t(academicSource[1].title, "上海交通大学"),
      city: t("Shanghai", "上海"),
      loc: t("Shanghai, China", "中国 · 上海"),
      degree: t("Ph.D. Candidate", "博士研究生"),
      since: t("Fall 2025", "2025 秋"),
      until: t("Present", "至今"),
      guide: "Guanjie Zheng",
      guideURL: "https://jhc.sjtu.edu.cn/~gjzheng/index.html",
    },
  ];
  const paths = {
    pin: "M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0ZM14 10a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z",
    out: "M5 19 19 5M6 5h13v13",
    close: "M5 5l14 14M19 5 5 19",
    prev: "m15 5-7 7 7 7",
    next: "m9 5 7 7-7 7",
    sort: "M7 20V4M3 8l4-4 4 4m6-4v16m4-4-4 4-4-4",
    grade: "M2 9l10-5 10 5-10 5zM5 11v6q7 5 14 0v-6m3-2v7",
    info: "M12 11v6m0-10v.01M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z",
    play: "M20 9a8.75 8.75 0 1 0 .3 5M20 4v5h-5",
  };
  const icon = (id) =>
    `<svg class="e-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[id]}"/></svg>`;
  const art = (id, c) => `<img class="${c}" draggable="false" alt="" loading="lazy" fetchpriority="low" src="${files[id]}">`;
  const a = (url, text, css = "") =>
    `<a class="${css}" href="${url}" target="_blank" rel="noopener noreferrer">${text}</a>`;
  const when = (p) =>
    `<span class="e-date"><span>${p.since}</span><span class="e-dash"> – </span><span>${p.until}</span></span>`;
  const school = (p) => `<h3 class="e-school">${p.title}</h3>`;
  const degree = (p) => `<p class="e-degree">${p.degree}</p>`;
  const joint = () =>
    `<p class="e-lab">${t("Joint training with ", "与")}${a(
      "https://www.shlab.org.cn/",
      t("Shanghai AI Laboratory", "上海人工智能实验室")
    )}${t("", "联合培养")}</p>`;
  const advisor = (p) => `<p class="e-guide">${t("Advisor", "导师")} <b>${a(p.guideURL, p.guide)}</b></p>`;
  const place = (p) => `<span class="e-city">${icon("pin")}${p.city}</span>`;
  const stamp = (p) => `<span class="e-seal e-seal${p.id}">${art(p.seal, "e-mark")}</span>`;
  const emblem = (p) => `<div class="e-emblem" aria-hidden="true">${stamp(p)}</div>`;
  const results = () => `<dl class="e-grades">
  <div><dt>GPA</dt><dd>4.17<small> / 4.5</small></dd></div>
  <div><dt>${t("Major rank", "专业排名")}</dt><dd>1<small> / 147</small></dd></div>
  <div><dt>${t("3 years in a row", "连续三年")}</dt><dd>${t("Top ", "前 ")}0.68%</dd></div>
 </dl>`;
  const summary = (p) => (p.id ? `<div class="e-phd">${joint()}${advisor(p)}</div>` : results());
  const heading = `<div class="e-head"><i></i>${
    key === "B" ? art("eduScroll", "e-scroll") : key === "C" ? art("blueCrown", "e-crown") : ""
  }<h2 id="${host.id}-heading">${
    key === "A"
      ? `<svg class="title-icon cap-icon" viewBox="0 0 118 90" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">
 <defs>
  <linearGradient id="cap-top" x2=".38" y2="1">
   <stop stop-color="#72edff"/><stop offset=".46" stop-color="#248cf8"/><stop offset="1" stop-color="#133d9a"/>
  </linearGradient>
  <linearGradient id="cap-band">
   <stop stop-color="#0a245e"/><stop offset=".3" stop-color="#1b7dda"/><stop offset=".67" stop-color="#16469f"/><stop offset="1" stop-color="#0b1e5a"/>
  </linearGradient>
  <linearGradient id="cap-gold" x2=".18" y2="1">
   <stop stop-color="#fff8b4"/><stop offset=".38" stop-color="#ffdf54"/><stop offset=".77" stop-color="#ffae18"/><stop offset="1" stop-color="#de7113"/>
  </linearGradient>
 </defs>
 <g stroke="#122e63" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
  <path fill="url(#cap-band)" d="M22 34h69l-2 32q-32 22-65 0Z"/>
  <path fill="url(#cap-gold)" stroke-width="2" d="M24 59q32 21 65 0v8q-32 22-65 0Z"/>
  <path fill="#113369" d="M4 26 56 8l55 18v9L56 57 4 35Z"/>
  <path fill="url(#cap-gold)" d="M4 26 56 4l55 22v6L56 52 4 32Z"/>
  <path fill="url(#cap-top)" stroke="#ffe793" stroke-width="2" d="m6 26 50-20 53 20-53 19Z"/>
  <path d="M12 26 56 9l29 10" fill="none" stroke="#acf5ff" stroke-width="3"/>
  <path d="M55 25 97 37q7 3 5 17" fill="none" stroke="#88500e" stroke-width="8"/>
  <path d="M55 24 97 36q7 3 5 17" fill="none" stroke="#ffdf55" stroke-width="5"/>
  <g fill="url(#cap-gold)" stroke="#8d480f" stroke-width="2">
   <ellipse cx="55" cy="24" rx="8.5" ry="5.5"/>
   <path d="M98 57q-5 10-5 24 10 6 20-1l-8-23Z"/>
   <circle cx="102" cy="54" r="7"/>
  </g>
  <path stroke="#fff5ad" stroke-width="3.5" d="m100 64-2 14m-47-55 4-1"/>
 </g>
</svg>`
      : ""
  }${t("Education", "教育经历")}</h2><i></i></div>`;
  const text = (p) => `<div class="e-lead">${when(p)}${place(p)}</div>${school(p)}${degree(p)}${summary(p)}`;
  const sky = () => {
    const replay = t("Replay the flight from Shenzhen to Shanghai", "重播深圳至上海的航线");
    return `<div class="e-sky">
    <div class="e-meteors" aria-hidden="true"><i></i><i></i></div>
    <button class="e-theme" type="button" role="switch" aria-checked="false" aria-label="Night mode">
 <svg viewBox="0 0 76 38" fill="none" aria-hidden="true" focusable="false">
  <rect class="sky-shell" x="1" y="1" width="74" height="36" rx="18" />
  <path d="M6 15Q9 5 20 5H56Q67 5 70 15" stroke="white" stroke-opacity=".42" stroke-width="2" stroke-linecap="round"/>
  <g class="little-clouds" fill="#f9feff">
   <path d="M37 26Q37 21 42 21Q44 13 51 18Q58 17 59 25Q64 25 64 29H34Q34 26 37 26Z"/>
   <path d="M47 13Q48 10 51 10Q55 5 60 10Q65 9 66 14H47Z" opacity=".67"/>
  </g>
  <g class="little-stars" fill="#fff5a5">
   <path d="M22 6L23.8 12 29 14 24 16 22 21 20 16 15 14 20 12Z M33 17L35 21 39 23 35 24.5 33 29 31 25 27 23 31 21Z"/>
   <circle cx="12" cy="23" r="1.65" fill="#fff"/><circle cx="37" cy="10" r="1.5" fill="#fff"/><circle cx="21" cy="28" r="1.15"/>
  </g>
  <g class="sky-knob">
   <circle cx="19" cy="20.8" r="14" fill="#143362" opacity=".39"/>
   <circle class="orb" cx="19" cy="19" r="13.7" stroke="#fffcd5" stroke-width="1.6"/>
   <path class="sun-glint" d="M10 18A9.8 9.8 0 0 1 18 10" stroke="#fff59d" stroke-width="3.8" stroke-linecap="round"/>
   <path class="moon-cut" d="M22 5A14.3 14.3 0 0 1 33 23Q23 29 16 20Q12 11 22 5Z" fill="#436288"/>
  </g>
 </svg>
</button><div class="starlight" aria-hidden="true"><i class="flare" style="left:96.75%;top:28.14%;--s:11px;--phase:-3.1s"></i><i class="" style="left:20.45%;top:35.88%;--s:2px;--phase:-4.5s"></i><i class="" style="left:82.45%;top:1.41%;--s:3px;--phase:-5.7s"></i><i class="" style="left:75.13%;top:37.36%;--s:2px;--phase:-5.8s"></i><i class="" style="left:6.92%;top:7.91%;--s:3px;--phase:-2.7s"></i><i class="" style="left:6.81%;top:49.73%;--s:1px;--phase:-1.1s"></i><i class="flare" style="left:11.68%;top:26.35%;--s:11px;--phase:-1.2s"></i><i class="" style="left:2.92%;top:21.32%;--s:3px;--phase:-5.2s"></i><i class="" style="left:47.73%;top:36.93%;--s:3px;--phase:-3.3s"></i><i class="" style="left:73.45%;top:6.22%;--s:3px;--phase:-2.9s"></i><i class="" style="left:89.32%;top:1.88%;--s:3px;--phase:-0.2s"></i><i class="" style="left:73.52%;top:31.09%;--s:2px;--phase:-5.7s"></i><i class="" style="left:44.51%;top:44.00%;--s:2px;--phase:-3.9s"></i><i class="flare" style="left:1.06%;top:44.96%;--s:11px;--phase:-0.0s"></i><i class="" style="left:77.72%;top:10.75%;--s:2px;--phase:-2.9s"></i><i class="" style="left:73.54%;top:32.66%;--s:2px;--phase:-5.3s"></i><i class="" style="left:86.25%;top:19.89%;--s:1px;--phase:-1.6s"></i><i class="" style="left:21.38%;top:32.31%;--s:3px;--phase:-4.1s"></i><i class="" style="left:87.52%;top:4.26%;--s:3px;--phase:-1.3s"></i><i class="" style="left:76.81%;top:21.84%;--s:3px;--phase:-2.5s"></i><i class="" style="left:85.71%;top:22.36%;--s:3px;--phase:-2.1s"></i><i class="" style="left:29.89%;top:42.40%;--s:2px;--phase:-0.3s"></i><i class="" style="left:89.06%;top:34.36%;--s:2px;--phase:-3.5s"></i><i class="" style="left:30.04%;top:40.10%;--s:2px;--phase:-1.6s"></i><i class="flare" style="left:27.41%;top:29.89%;--s:11px;--phase:-4.6s"></i><i class="" style="left:33.20%;top:40.62%;--s:3px;--phase:-3.1s"></i><i class="" style="left:79.40%;top:9.22%;--s:1px;--phase:-5.7s"></i><i class="" style="left:79.02%;top:18.54%;--s:1px;--phase:-0.0s"></i><i class="" style="left:97.10%;top:24.41%;--s:3px;--phase:-0.2s"></i><i class="" style="left:52.05%;top:31.92%;--s:1px;--phase:-1.1s"></i><i class="flare" style="left:81.90%;top:7.39%;--s:11px;--phase:-3.5s"></i><i class="" style="left:59.60%;top:31.74%;--s:1px;--phase:-3.2s"></i><i class="" style="left:11.09%;top:43.17%;--s:2px;--phase:-2.5s"></i><i class="" style="left:70.89%;top:21.11%;--s:1px;--phase:-4.5s"></i><i class="" style="left:41.64%;top:47.22%;--s:1px;--phase:-1.4s"></i><i class="" style="left:68.75%;top:26.29%;--s:1px;--phase:-1.7s"></i><i class="flare" style="left:83.05%;top:36.94%;--s:11px;--phase:-4.4s"></i><i class="" style="left:2.33%;top:8.48%;--s:2px;--phase:-5.8s"></i><i class="" style="left:44.04%;top:36.18%;--s:1px;--phase:-0.7s"></i><i class="" style="left:13.54%;top:5.87%;--s:3px;--phase:-3.1s"></i><i class="" style="left:3.57%;top:31.96%;--s:3px;--phase:-3.5s"></i><i class="flare" style="left:77.54%;top:6.47%;--s:11px;--phase:-3.2s"></i><i class="" style="left:29.65%;top:32.02%;--s:3px;--phase:-5.8s"></i><i class="" style="left:12.01%;top:25.92%;--s:2px;--phase:-2.3s"></i><i class="" style="left:62.87%;top:35.38%;--s:1px;--phase:-1.7s"></i><i class="flare" style="left:87.11%;top:42.57%;--s:11px;--phase:-2.8s"></i><i class="" style="left:69.56%;top:39.19%;--s:3px;--phase:-5.5s"></i><i class="" style="left:93.85%;top:44.37%;--s:1px;--phase:-1.6s"></i><i class="" style="left:33.96%;top:32.49%;--s:2px;--phase:-0.4s"></i><i class="" style="left:24.56%;top:40.05%;--s:2px;--phase:-1.8s"></i><i class="" style="left:56.99%;top:48.64%;--s:2px;--phase:-5.0s"></i><i class="" style="left:37.81%;top:45.15%;--s:3px;--phase:-4.3s"></i><i class="flare" style="left:69.02%;top:28.87%;--s:11px;--phase:-5.0s"></i><i class="" style="left:91.26%;top:13.85%;--s:3px;--phase:-1.9s"></i><i class="" style="left:16.64%;top:44.14%;--s:3px;--phase:-3.5s"></i><i class="" style="left:59.76%;top:26.93%;--s:1px;--phase:-3.6s"></i><i class="" style="left:54.90%;top:28.54%;--s:1px;--phase:-3.3s"></i><i class="" style="left:79.41%;top:27.95%;--s:3px;--phase:-4.6s"></i><i class="" style="left:80.40%;top:30.79%;--s:2px;--phase:-0.9s"></i><i class="flare" style="left:14.54%;top:14.78%;--s:11px;--phase:-4.3s"></i><i class="" style="left:9.35%;top:37.34%;--s:1px;--phase:-2.3s"></i><i class="" style="left:90.42%;top:22.86%;--s:3px;--phase:-5.6s"></i><i class="" style="left:23.76%;top:6.85%;--s:1px;--phase:-5.8s"></i><i class="" style="left:33.31%;top:3.54%;--s:1px;--phase:-4.2s"></i><i class="" style="left:74.00%;top:10.58%;--s:1px;--phase:-3.6s"></i><i class="flare" style="left:39.24%;top:38.42%;--s:11px;--phase:-1.0s"></i><b class="crescent"></b></div>${heading}
   <div class="e-scene">
    <svg class="e-land" viewBox="0 0 1200 300" preserveAspectRatio="none" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">
 <defs>
  <linearGradient id="e-water" x2="0" y2="1"><stop stop-color="var(--lagoon)"/><stop offset="1" stop-color="var(--foam)"/></linearGradient>
  <linearGradient id="e-facade" x2=".7" y2="1"><stop stop-color="var(--glass)"/><stop offset="1" stop-color="var(--city)"/></linearGradient>
  <g id="e-cloud"><path fill="var(--cloud)" d="M0 46Q1 26 23 28C25 4 53 -10 71 12 85 1 112 9 113 28Q141 25 143 46Z"/><path fill="#84cff9" opacity=".2" d="M2 42h130l10 4H0z"/></g>
  <g id="e-pine"><path fill="#0b677b" d="M-2 -12h4v16h-4z"/><path fill="#238b84" d="M0-42L-10-20H-6L-15-5H15L6-20H10Z"/><path fill="#84cc66" d="M0-42L-10-20H-6L-15-5H0Z"/></g>
  <g id="e-building"><path fill="#e2b893" d="M-52-32H54V3H-52Z"/><path fill="#fff3cc" d="M-50-32H40V3H-50Z"/><path fill="#744b4a" d="M-55-29H56V-33H-55Z"/><path fill="#ea7746" d="M-58-32L-44-45H41L59-32Z"/><path fill="#b84d37" d="M28-45H41L59-32H39Z"/><path fill="#476c8e" d="M-43-21H-36V-9H-43ZM-30-21H-23V-9H-30ZM12-21H19V-9H12ZM25-21H32V-9H25Z"/><path fill="#ffeac0" d="M-21-30H11V3H-21Z"/><path d="M-24-30L-5-46L14-30Z" fill="#fffae0" stroke="#944438" stroke-width="3"/><path fill="#546086" d="M-12 3V-13a7 7 0 0 1 14 0V3Z"/></g>
 </defs>
 <g class="e-clouds"><use href="#e-cloud" transform="translate(-36 43) scale(1.5)"/><use href="#e-cloud" transform="translate(312 83) scale(.69)" opacity=".77"/><use href="#e-cloud" transform="translate(747 93) scale(.88)" opacity=".65"/><use href="#e-cloud" transform="translate(1070 17) scale(1.35)"/></g>
 <g fill="var(--far)"><path d="M0 134L82 176L164 150L290 196L363 151L449 183L517 168L611 214L735 192L833 166L913 185L1112 142L1200 100V244H0Z"/><path d="M309 214V171H335V214H351V148H367V193H394V180H413V199H441V173H460V215H477V186H513V226H718V182H732V195H761V153H783V183H809V163H831V228H309Z"/></g>
 <g fill="var(--city)">
  <path d="M0 110H29V147H60V92H86V120H105V222H0ZM146 225V82H168V149H190V106H215V166H269V122H293V233ZM335 218V143H357V177H394V161H411V214ZM759 218V164H780V146H819V193H840V134H869V215ZM925 216V100H944V153H965V129H1000V212ZM1052 199V141H1074V108H1101V221ZM1131 215V88H1166V164H1178V149H1200V226Z"/>
 </g>
 <!-- Shenzhen, with the Ping An tower and the tapered China Resources tower -->
 <g fill="url(#e-facade)">
  <path d="M91 214L99 73L116 12L134 73L144 214Z"/><path d="M195 216Q196 132 227 61Q249 113 246 216Z"/>
  <path d="M36 216V130L65 103L75 120V216ZM276 223V107L311 89V223ZM356 218V148L388 127V218Z"/>
  <path d="M1080 218L1095 62L1115 35L1134 186L1136 218Z"/>
 </g>
 <g fill="#daffff" opacity=".58"><path d="M116 12L109 72L105 190L99 73ZM227 61Q203 136 208 192H199Q194 145 227 61M276 107L287 110V189H276ZM36 130L65 103L49 133V184H36Z"/></g>
 <path d="M116 28V206M126 69L134 200M220 97Q226 131 223 216M237 119L239 201M292 108V218" stroke="var(--stripe)" stroke-width="3" opacity=".8"/>
 <!-- Shanghai, the Oriental Pearl, the Shanghai Tower and World Financial Center -->
 <g fill="url(#e-facade)">
  <path d="M965 225V103L981 43H1007L1012 225ZM986 54L982 72H1000V54Z" fill-rule="evenodd"/>
  <path d="M1023 221Q1032 164 1029 130L1024 32L1065 13Q1057 67 1065 105T1078 223Z"/>
  <path d="M1143 226L1156 114H1179L1192 226Z"/>
 </g>
 <g stroke="var(--stripe)" stroke-width="4" fill="none"><path d="M1031 39Q1034 85 1045 104T1058 210M992 79V207M1003 96L1006 203"/></g>
 <path d="M1025 33L1065 13L1063 29L1026 44Z" fill="#e4fbff" opacity=".8"/>
<g class="night-lights" aria-hidden="true">
 <path fill="#adcfff" opacity="0.65" d="M4 125h3.8v4h-3.8zM18 133h3.8v4h-3.8zM18 141h3.8v4h-3.8zM18 149h3.8v4h-3.8zM64 101h3.8v4h-3.8zM64 109h3.8v4h-3.8zM71 117h3.8v4h-3.8zM51 149h3.8v4h-3.8zM58 149h3.8v4h-3.8zM76 134h3.8v4h-3.8zM83 158h3.8v4h-3.8zM90 158h3.8v4h-3.8zM110 83h3.8v4h-3.8zM110 139h3.8v4h-3.8zM110 155h3.8v4h-3.8zM120 134h3.8v4h-3.8zM128 123h3.8v4h-3.8zM128 139h3.8v4h-3.8zM101 124h3.8v4h-3.8zM150 108h3.8v4h-3.8zM150 148h3.8v4h-3.8zM157 156h3.8v4h-3.8zM174 160h3.8v4h-3.8zM201 124h3.8v4h-3.8zM201 148h3.8v4h-3.8zM201 156h3.8v4h-3.8zM213 124h3.8v4h-3.8zM213 140h3.8v4h-3.8zM276 149h3.8v4h-3.8zM297 133h3.8v4h-3.8zM297 141h3.8v4h-3.8zM297 173h3.8v4h-3.8zM339 156h3.8v4h-3.8zM339 172h3.8v4h-3.8zM360 157h3.8v4h-3.8zM360 181h3.8v4h-3.8zM374 181h3.8v4h-3.8zM443 180h3.8v4h-3.8zM479 190h3.8v4h-3.8zM493 190h3.8v4h-3.8zM774 159h3.8v4h-3.8zM793 160h3.8v4h-3.8zM800 160h3.8v4h-3.8zM807 184h3.8v4h-3.8zM845 140h3.8v4h-3.8zM845 148h3.8v4h-3.8zM852 148h3.8v4h-3.8zM845 156h3.8v4h-3.8zM859 172h3.8v4h-3.8zM930 108h3.8v4h-3.8zM930 124h3.8v4h-3.8zM930 132h3.8v4h-3.8zM950 159h3.8v4h-3.8zM957 159h3.8v4h-3.8zM950 167h3.8v4h-3.8zM972 126h3.8v4h-3.8zM982 84h3.8v4h-3.8zM996 121h3.8v4h-3.8zM996 137h3.8v4h-3.8zM1045 52h3.8v4h-3.8zM1045 60h3.8v4h-3.8zM1052 68h3.8v4h-3.8zM1038 76h3.8v4h-3.8zM1038 84h3.8v4h-3.8zM1045 84h3.8v4h-3.8zM1045 92h3.8v4h-3.8zM1053 98h3.8v4h-3.8zM1060 98h3.8v4h-3.8zM1046 114h3.8v4h-3.8zM1057 126h3.8v4h-3.8zM1064 126h3.8v4h-3.8zM1057 142h3.8v4h-3.8zM1034 134h3.8v4h-3.8zM1034 150h3.8v4h-3.8zM1034 158h3.8v4h-3.8zM1088 126h3.8v4h-3.8zM1088 134h3.8v4h-3.8zM1088 150h3.8v4h-3.8zM1081 158h3.8v4h-3.8zM1102 77h3.8v4h-3.8zM1102 93h3.8v4h-3.8zM1109 149h3.8v4h-3.8zM1118 128h3.8v4h-3.8zM1118 152h3.8v4h-3.8zM1138 137h3.8v4h-3.8zM1145 137h3.8v4h-3.8zM1152 153h3.8v4h-3.8zM1166 122h3.8v4h-3.8zM1173 122h3.8v4h-3.8zM1159 130h3.8v4h-3.8zM1173 130h3.8v4h-3.8zM1159 138h3.8v4h-3.8zM1159 146h3.8v4h-3.8zM1173 154h3.8v4h-3.8zM1194 161h3.8v4h-3.8z"/><g fill="#ffda83" opacity=".93">
  <path class="e-windows" d="M4 117h3.8v4h-3.8zM44 149h3.8v4h-3.8zM128 147h3.8v4h-3.8zM213 116h3.8v4h-3.8zM297 157h3.8v4h-3.8zM404 183h3.8v4h-3.8zM859 140h3.8v4h-3.8zM972 166h3.8v4h-3.8zM1041 134h3.8v4h-3.8zM1102 69h3.8v4h-3.8zM1118 144h3.8v4h-3.8z"/>
  <path class="e-windows" d="M11 125h3.8v4h-3.8zM51 157h3.8v4h-3.8zM128 155h3.8v4h-3.8zM224 94h3.8v4h-3.8zM304 157h3.8v4h-3.8zM443 188h3.8v4h-3.8zM859 148h3.8v4h-3.8zM996 89h3.8v4h-3.8zM1041 150h3.8v4h-3.8zM1102 85h3.8v4h-3.8zM1152 121h3.8v4h-3.8z"/>
  <path class="e-windows" d="M18 125h3.8v4h-3.8zM83 134h3.8v4h-3.8zM101 148h3.8v4h-3.8zM224 110h3.8v4h-3.8zM374 157h3.8v4h-3.8zM767 167h3.8v4h-3.8zM937 124h3.8v4h-3.8zM996 97h3.8v4h-3.8zM1081 118h3.8v4h-3.8zM1109 93h3.8v4h-3.8zM1152 145h3.8v4h-3.8z"/>
  <path class="e-windows" d="M71 109h3.8v4h-3.8zM90 142h3.8v4h-3.8zM157 92h3.8v4h-3.8zM224 118h3.8v4h-3.8zM374 165h3.8v4h-3.8zM767 183h3.8v4h-3.8zM957 175h3.8v4h-3.8zM996 113h3.8v4h-3.8zM1088 118h3.8v4h-3.8zM1102 109h3.8v4h-3.8zM1194 153h3.8v4h-3.8z"/>
  <path class="e-windows" d="M64 117h3.8v4h-3.8zM110 123h3.8v4h-3.8zM150 100h3.8v4h-3.8zM224 142h3.8v4h-3.8zM374 173h3.8v4h-3.8zM774 183h3.8v4h-3.8zM986 110h3.8v4h-3.8zM996 145h3.8v4h-3.8zM1081 126h3.8v4h-3.8zM1109 117h3.8v4h-3.8zM1180 169h3.8v4h-3.8z"/>
  <path class="e-windows" d="M64 133h3.8v4h-3.8zM110 131h3.8v4h-3.8zM150 124h3.8v4h-3.8zM233 115h3.8v4h-3.8zM367 181h3.8v4h-3.8zM767 191h3.8v4h-3.8zM979 118h3.8v4h-3.8zM1052 60h3.8v4h-3.8zM1081 150h3.8v4h-3.8zM1118 104h3.8v4h-3.8z"/>
  <path class="e-windows" d="M51 133h3.8v4h-3.8zM120 94h3.8v4h-3.8zM150 156h3.8v4h-3.8zM297 117h3.8v4h-3.8zM375 164h3.8v4h-3.8zM786 160h3.8v4h-3.8zM979 142h3.8v4h-3.8zM1046 106h3.8v4h-3.8zM1088 158h3.8v4h-3.8zM1118 112h3.8v4h-3.8z"/>
  <path class="e-windows" d="M58 133h3.8v4h-3.8zM120 110h3.8v4h-3.8zM194 124h3.8v4h-3.8zM297 149h3.8v4h-3.8zM404 167h3.8v4h-3.8zM807 160h3.8v4h-3.8zM979 158h3.8v4h-3.8zM1060 114h3.8v4h-3.8zM1109 61h3.8v4h-3.8zM1118 120h3.8v4h-3.8z"/>
 </g><path fill="#fff2c2" opacity="1" d="M4 141h3.8v4h-3.8zM11 149h3.8v4h-3.8zM71 101h3.8v4h-3.8zM71 133h3.8v4h-3.8zM44 133h3.8v4h-3.8zM58 141h3.8v4h-3.8zM83 150h3.8v4h-3.8zM120 86h3.8v4h-3.8zM128 131h3.8v4h-3.8zM157 116h3.8v4h-3.8zM150 140h3.8v4h-3.8zM157 140h3.8v4h-3.8zM150 164h3.8v4h-3.8zM194 116h3.8v4h-3.8zM194 132h3.8v4h-3.8zM283 133h3.8v4h-3.8zM283 149h3.8v4h-3.8zM339 148h3.8v4h-3.8zM346 172h3.8v4h-3.8zM367 157h3.8v4h-3.8zM360 173h3.8v4h-3.8zM375 156h3.8v4h-3.8zM767 175h3.8v4h-3.8zM800 152h3.8v4h-3.8zM807 152h3.8v4h-3.8zM786 184h3.8v4h-3.8zM937 108h3.8v4h-3.8zM979 126h3.8v4h-3.8zM979 150h3.8v4h-3.8zM986 150h3.8v4h-3.8zM979 166h3.8v4h-3.8zM996 81h3.8v4h-3.8zM996 105h3.8v4h-3.8zM1006 110h3.8v4h-3.8zM1006 134h3.8v4h-3.8zM1045 76h3.8v4h-3.8zM1053 114h3.8v4h-3.8zM1041 126h3.8v4h-3.8zM1109 101h3.8v4h-3.8zM1102 125h3.8v4h-3.8zM1109 125h3.8v4h-3.8zM1118 136h3.8v4h-3.8zM1138 97h3.8v4h-3.8zM1152 97h3.8v4h-3.8zM1145 145h3.8v4h-3.8zM1159 122h3.8v4h-3.8zM1173 146h3.8v4h-3.8z"/>
 <path d="M116 13L113 38 M1114 35L1095 62 M1027 37L1062 20" stroke="#fff0ba" stroke-width="2"/>
</g>
<g class="e-pearl" transform="translate(-83 0)">
 <g stroke="var(--needle)" fill="var(--rose)">
  <path d="M897 225L913 152L929 225M913 152V41M904 148L910 80M922 148L916 80" fill="none" stroke-width="6"/>
  <path d="M913 54V6" stroke-width="2.5"/>
  <circle cx="913" cy="145" r="22" stroke-width="4"/><circle cx="913" cy="75" r="14" stroke-width="3"/><circle cx="913" cy="40" r="5"/>
  <path d="M888 144H938M895 76H931" stroke-width="4"/>
 </g>
 <g class="pearl-signal" fill="#fffbc1" stroke="#ffca40">
  <circle cx="913" cy="7" r="4"/><circle cx="913" cy="40" r="5"/>
  <circle cx="913" cy="75" r="13"/><circle cx="913" cy="145" r="20"/>
  <path fill="none" stroke="#fff" stroke-width="3" d="M896 76h34M889 145h48M913 26V0"/>
 </g>
 <g fill="#fff" opacity=".75"><circle cx="906" cy="136" r="5"/><circle cx="908" cy="70" r="3"/></g>
 <g class="night-lights">
  <circle class="beacons" fill="#ffda99" cx="913" cy="7" r="3.1"/>
  <path stroke="#ffde9c" stroke-width="3" d="M898 76h30 M891 145h44 M907 41h12"/>
 </g>
</g>
<g class="night-lights" aria-hidden="true">
 <g class="beacons" fill="#ffda99"><circle cx="116" cy="14" r="2.5"/><circle cx="1115" cy="36" r="2.6"/></g>
</g>
 <path fill="var(--lagoon)" d="M0 201L126 210L370 200L406 210L647 207L781 211L987 201L1200 206V300H0Z"/>
 <path fill="url(#e-water)" d="M0 209H1200V300H0Z"/>
 <path class="e-ripples" stroke="var(--glint)" opacity=".78" stroke-width="4" stroke-linecap="round" d="M392 218H530M482 229H577M576 213H661M696 223H773M668 233H711M587 248H632M459 271H510M729 256H799M500 237H523M350 255H420M541 267H569M694 284H752"/>
 <g class="e-shore">
  <path fill="#348b90" d="M0 163L86 173L142 181L211 175L316 188L406 219H0ZM1200 170L1090 181L1030 176L979 185L915 182L784 219H1200Z"/>
  <path fill="#386b83" d="M0 205L376 215L470 238L394 251L369 275L217 284L115 300H0ZM1200 201L931 215L751 245L820 268L922 282L1200 300Z"/>
  <path fill="#44915b" d="M0 183L89 201L214 192L374 213L468 237L388 244L361 268L238 275L120 288L0 282ZM1200 171L1107 194L976 197L818 219L752 244L850 251L902 270L1200 287Z"/>
  <path fill="#77bb5c" d="M0 183L105 199L181 184L319 207L258 234L136 244L45 233L0 245ZM1200 182L1030 198L945 212L907 241L1085 234L1200 248Z"/>
  <path fill="#bcda74" d="M132 215L274 218L222 240L100 247Z M759 243L868 220L965 211L926 232L812 247Z"/>
  <use href="#e-building" transform="translate(131 211) scale(.97)"/><use href="#e-building" transform="translate(1062 216) scale(1.09)"/>
  <g><use href="#e-pine" transform="translate(8 224) scale(2.45)"/><use href="#e-pine" transform="translate(49 244) scale(1.7)"/><use href="#e-pine" transform="translate(75 222) scale(1.45)"/><use href="#e-pine" transform="translate(168 226) scale(.83)"/><use href="#e-pine" transform="translate(341 215) scale(.9)"/><use href="#e-pine" transform="translate(366 233) scale(1.1)"/><use href="#e-pine" transform="translate(878 221) scale(.73)"/><use href="#e-pine" transform="translate(837 237)"/><use href="#e-pine" transform="translate(1126 230) scale(1.3)"/><use href="#e-pine" transform="translate(1168 241) scale(2.25)"/><use href="#e-pine" transform="translate(1199 211) scale(2.1)"/></g>
 </g>
<g class="night-lights hall-lamps" fill="#ffde81"><path transform="translate(131 211) scale(0.97)" d="M-43-21h7v12h-7ZM-30-21h7v12h-7ZM12-21h7v12h-7ZM25-21h7v12h-7Z"/><path transform="translate(1062 216) scale(1.09)" d="M-43-21h7v12h-7ZM-30-21h7v12h-7ZM12-21h7v12h-7ZM25-21h7v12h-7Z"/></g>
<g class="night-lights glimmer" fill="none" stroke-linecap="round" stroke-width="2.7" stroke="#ffe7a3"><path d="M424 218h18m7 0h12m-23 6h13m-1 6h20M767 216h19m-43 6h21m-28 9h16m-37 7h20M694 269h21M476 251h21"/></g>
 <g class="e-sail" fill="#fffceb"><path d="M538 224L550 207V224Z M553 199L570 224H553Z"/><path fill="#ef835b" d="M535 226H572L566 232H541Z"/></g>
</svg>

    <div class="e-arc">
     <svg class="e-trail" viewBox="0 0 500 140" preserveAspectRatio="none" aria-hidden="true">
      <path class="e-under" d="M0 135 Q245 -90 500 135" pathLength="100"/>
      <path class="e-dashes" d="M0 135 Q245 -90 500 135" pathLength="100"/>
      <path class="e-cross" d="M0 135 Q245 -90 500 135" pathLength="100"/>
      <g class="e-locator"><circle r="5.5"/></g>
     </svg>
     ${data.map((p) => `<div class="e-stop e-stop${p.id}">${emblem(p)}<span>${p.city}</span></div>`).join("")}
     <button class="e-air" title="${replay}" aria-label="${replay}" data-replay>
      <img class="e-balloon" draggable="false" alt="" src="${balloonPreview}">
      <span>${icon("play")}</span>
     </button>
    </div>
   </div>
  </div>
  <div class="e-shoreline">${data
    .map((p) => `<article class="e-entry e-destination">${text(p)}</article>`)
    .join("")}</div>`;
  };
  host.dataset.mode = key;
  host.lang = t("en", "zh-CN");
  host.setAttribute("aria-labelledby", host.id + "-heading");
  host.innerHTML = `<div class="e-surface"><div class="e-wrap">${sky()}</div></div>`;
  const q = (s) => host.querySelector(s);
  const scene = q(".e-scene"),
    air = q(".e-air"),
    line = q(".e-cross"),
    pilot = q(".e-locator");
  const replayLabel = air.title;
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  host._clearFlight?.();
  const skyline = q(".e-sky");
  const visibility = new IntersectionObserver(([entry]) => {
    skyline.classList.toggle("in-view", entry.isIntersecting);
  });
  visibility.observe(skyline);
  skyline.querySelectorAll(".e-windows").forEach((bank) => {
    bank.style.setProperty("--cycle", (7 + Math.random() * 10).toFixed(1) + "s");
    bank.style.setProperty("--offset", (-Math.random() * 12).toFixed(1) + "s");
  });
  let frame = 0,
    watcher = null,
    startTimer = 0;
  function cancel() {
    cancelAnimationFrame(frame);
    clearTimeout(startTimer);
    watcher?.disconnect();
  }
  function paint(u) {
    // The trail is the initial segment of the same quadratic as the dashed route between cities.
    const arch = 4 * u * (1 - u);
    const x = 490 * u + 10 * u * u,
      y = 135 - 112.5 * arch;
    line.setAttribute("d", `M0 135 Q${245 * u} ${135 - 225 * u} ${x} ${y}`);
    pilot.setAttribute("transform", `translate(${x} ${y})`);
    const drift = arch * Math.sin(u * Math.PI * 4);
    air.style.left = x / 5 + "%";
    air.style.top = y / 1.4 + "%";
    air.style.setProperty("--lift", String(1 - 0.81 * arch));
    air.style.setProperty("--sway", arch * 3 + drift * 3 - arch * 6 * u + "deg");
    air.style.setProperty("--size", String(0.83 + 0.17 * arch));
  }
  function setFlight(state) {
    scene.dataset.flight = state;
    const inAir = state === "flying";
    const start = state === "ready";
    const label = start ? t("Fly from Shenzhen to Shanghai", "从深圳飞往上海") : replayLabel;
    air.setAttribute("aria-label", label);
    air.title = label;
    air.setAttribute("aria-busy", String(inAir));
    if (!inAir) paint(start ? 0 : 1);
    model.arrived = state === "arrived";
  }
  function replayTrip() {
    cancel();
    if (motion.matches) {
      setFlight(scene.dataset.flight === "arrived" ? "ready" : "arrived");
      return;
    }
    const again = scene.dataset.flight !== "ready";
    let first;
    scene.classList.toggle("restart", again);
    function launch() {
      scene.classList.remove("restart");
      paint(0);
      setFlight("flying");
      function next(now) {
        if (!air.isConnected) return;
        first ??= now;
        const t = Math.min(1, (now - first) / 3650);
        const u = t * t * (3 - 2 * t);
        paint(u);
        if (t < 1) frame = requestAnimationFrame(next);
        else setFlight("arrived");
      }
      frame = requestAnimationFrame(next);
    }
    if (again) startTimer = setTimeout(launch, 145);
    else launch();
  }
  function onMotion() {
    cancel();
    scene.classList.remove("restart");
    if (scene.dataset.flight === "flying") setFlight("arrived");
  }
  motion.addEventListener("change", onMotion);
  host._clearFlight = () => {
    visibility.disconnect();
    cancel();
    motion.removeEventListener("change", onMotion);
  };
  host.onclick = (e) => {
    if (e.target.closest(".e-theme")) window.beijingClock.toggle();
    else if (e.target.closest("[data-replay]")) replayTrip();
  };
  syncSky();
  setFlight(state?.arrived ? "arrived" : "ready");
  if (!state?.arrived && !motion.matches && "IntersectionObserver" in window) {
    watcher = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting && e.intersectionRatio >= 0.55)) {
          watcher.disconnect();
          startTimer = setTimeout(replayTrip, 360);
        }
      },
      { threshold: [0.55] }
    );
    watcher.observe(scene);
  }
  return model;
}

(() => {
  const host = $("#education"),
    models = {};
  function show(key) {
    models[key] = mountEducation(host, key, { cn: zh, files, state: models[key] });
    window.deck.refresh();
  }
  function jump(smooth = false) {
    window.deck.go("education", smooth);
  }
  show(host.dataset.mode);
  $("#toEducation").addEventListener("click", () => jump(true));
  $("#lang").addEventListener("click", () => show(host.dataset.mode));
  window.royalEducation = {
    open(key, state) {
      if (state) models[key] = state;
      show(key);
      jump();
    },
    get state() {
      return models[host.dataset.mode];
    },
    jump,
  };
  if (window === parent && location.hash === "#education") {
    document.fonts.ready.then(() => jump());
  }
})();
