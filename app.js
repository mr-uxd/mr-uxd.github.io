import { sanaap } from './sanaap.js';
const $ = (s) => document.querySelector(s);
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const ease = (t) => t * t * (3 - 2 * t);
const arrow = '<svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M3 10H16M11 5L16 10L11 15" stroke="currentColor" stroke-width="1.4"/></svg>';
const external = '<svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M5 15L15 5M5 5H15V15" stroke="currentColor" stroke-width="1.4"/></svg>';
const download = '<svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M10 3V13M5 8.5L10 13.5L15 8.5M4 17H16" stroke="currentColor" stroke-width="1.4"/></svg>';
let contact = { email:'mahdirabeie.uxd@gmail.com', linkedin:'https://www.linkedin.com/in/mahdi-rabeie/', resumeUrl:'/Mahdi-Rabeie-Resume.pdf' };
const ui = {
  en: { work:'Work',journey:'Journey',contact:'Contact',route:'THE ROUTE',motion:'Motion on',motionOff:'Motion off',scroll:'SCROLL TO EXPLORE',journal:'FIELD NOTES / CAREER JOURNAL',explore:'View project',begin:'Begin the journey',next:'Continue the journey',challenge:'The challenge',role:'My contribution',process:'Selected work',outcome:'The outcome',back:'Back to the atlas',read:'View project',notes:'CAREER FIELD NOTES',chapter:'CHAPTER',currently:'CURRENT CHAPTER',sketch:'AN ATLAS OF EXPERIENCE',close:'Close journal',conversation:'Start a conversation',link:'LinkedIn',index:'THE JOURNEY SO FAR',end:'THE NEXT DESTINATION',open:'Open the next chapter',based:'Results from my resume',military:'Military service',destination:'Next chapter',toStart:'Back to the start',toEnd:'Jump to the end',gallery:'Gallery',contactTitle:'Let’s talk',contactLead:'Tell me about your product, your team, or the problem you want to solve.',name:'Your name',email:'Email',subject:'Subject',message:'Message',send:'Send message',sending:'Sending…',sent:'Thanks! Your message was sent. I’ll get back to you soon.',failed:'Something went wrong. Please try again or reach out directly.',invalid:'Please enter your name, a valid email and a message.',tooMany:'Too many messages. Please try again later.',reach:'Or reach me directly',phone:'Phone',telegram:'Telegram',whatsapp:'WhatsApp',resume:'Resume',resumeAction:'Download resume',dribbble:'Dribbble',behance:'Behance'},
  fa: { work:'کارها',journey:'مسیر من',contact:'تماس',route:'مسیر سفر',motion:'حرکت روشن',motionOff:'حرکت خاموش',scroll:'با اسکرول سفر را شروع کن',journal:'یادداشت‌های سفر / دفترچهٔ کاری',explore:'دیدن پروژه',begin:'شروع سفر',next:'ادامهٔ سفر',challenge:'مسئله',role:'نقش من',process:'کارهای منتخب',outcome:'نتیجه',back:'بازگشت به نقشه',read:'دیدن پروژه',notes:'یادداشت‌های مسیر کاری',chapter:'فصل',currently:'فصل فعلی',sketch:'اطلسی از تجربه‌ها',close:'بستن دفترچه',conversation:'شروع یک گفت‌وگو',link:'لینکدین',index:'مسیر من تا اینجا',end:'مقصد بعدی',open:'رفتن به فصل بعد',based:'نتیجه‌های ثبت‌شده در رزومه',military:'سربازی',destination:'فصل بعدی',toStart:'بازگشت به ابتدای سفر',toEnd:'رفتن به انتهای سفر',gallery:'تصاویر',contactTitle:'بیایید صحبت کنیم',contactLead:'دربارهٔ محصول، تیم یا مسئله‌ای که می‌خواهید حل کنید برایم بنویسید.',name:'نام شما',email:'ایمیل',subject:'موضوع',message:'پیام',send:'ارسال پیام',sending:'در حال ارسال…',sent:'ممنون! پیامتان ارسال شد و به‌زودی پاسخ می‌دهم.',failed:'مشکلی پیش آمد. دوباره تلاش کنید یا مستقیم با من در تماس باشید.',invalid:'لطفاً نام، ایمیل معتبر و متن پیام را وارد کنید.',tooMany:'تعداد پیام‌ها زیاد است. کمی بعد دوباره تلاش کنید.',reach:'یا مستقیم در ارتباط باشید',phone:'تلفن',telegram:'تلگرام',whatsapp:'واتس‌اپ',resume:'رزومه',resumeAction:'دانلود رزومه',dribbble:'دریبل',behance:'بیهنس'}
};
const chapters = [
  { id:'home',type:'intro',name:'Overview',position:[800,490],zoom:.83,
    en:{eyebrow:'PRODUCT DESIGNER · EXPLORER · SYSTEMS THINKER',title:'Designing better journeys,<br><em>one product at a time.</em>',description:"I’m Mahdi, a product designer at Sanaap. I design insurance workflows and the components behind them.",tags:[]},
    fa:{eyebrow:'طراح محصول · اهل سفر · علاقه‌مند به سیستم‌ها',title:'طراحی مسیرهای بهتر،<br><em>هر بار با یک محصول.</em>',description:'من مهدی‌ام، طراح محصول در سناپ. گردش کار ارزیابی خسارت و اجزای دیزاین‌سیستم را طراحی می‌کنم.',tags:[]}},
  {id:'oteacher',type:'work',name:'Oteacher',position:[380,300],marker:[352,420],zoom:1.05,year:'2022',initial:'Ot',
    en:{eyebrow:'01 / FIRST STEPS',title:'Every journey starts<br>with <em>curiosity.</em>',description:'Oteacher was an early chapter in my product design journey: understanding users, shaping dashboards, and building a shared UI foundation.',tags:['User research','B2B dashboards','Ant Design'],lead:'Learning to listen. Then learning to build.',challenge:'Understand user needs and support a clearer experience across learning and business-facing products.',role:'User research, interviews and surveys, competitor benchmarking, dashboard design, and an Ant Design-based UI kit.',projects:[['Research before pixels','User interviews, surveys, and competitor benchmarks informed the design work.'],['A shared visual language','An Ant Design-based UI kit supported consistent interface design.'],['Business-facing dashboards','Designed B2B dashboard experiences to support business operations.']],outcome:'A stronger foundation in evidence-informed design, reusable UI, and collaboration around product experiences.'},
    fa:{eyebrow:'۰۱ / اولین قدم‌ها',title:'هر سفر با<br><em>کنجکاوی</em> شروع می‌شود.',description:'اوتیچر از فصل‌های ابتدایی مسیر طراحی محصول من بود؛ شناخت کاربران، طراحی داشبورد و ساختن یک پایهٔ مشترک برای رابط‌ها.',tags:['تحقیق کاربر','داشبورد B2B','Ant Design'],lead:'اول شنیدن، بعد ساختن.',challenge:'شناخت نیاز کاربران و روشن‌تر کردن تجربه در محصولات آموزشی و بخش‌های کسب‌وکاری.',role:'تحقیق کاربر، مصاحبه و پرسش‌نامه، بررسی رقبا، طراحی داشبورد و ساخت UI Kit مبتنی بر Ant Design.',projects:[['تحقیق قبل از پیکسل','مصاحبه‌ها، پرسش‌نامه‌ها و بررسی رقبا به تصمیم‌های طراحی کمک کردند.'],['زبان بصری مشترک','ساخت یک UI Kit مبتنی بر Ant Design برای هماهنگی رابط‌ها.'],['داشبوردهای کسب‌وکاری','طراحی تجربهٔ داشبورد B2B برای پشتیبانی از فعالیت‌های کسب‌وکار.']],outcome:'پایه‌ای محکم‌تر در طراحی مبتنی بر شناخت کاربر، رابط‌های قابل استفادهٔ مجدد و همکاری محصولی.'}},
  {id:'gaj',type:'work',name:'Gaj',position:[1060,510],marker:[1072,650],zoom:1.05,year:'2022 — 2023',initial:'G',
    en:{eyebrow:'02 / PRODUCT AT SCALE',title:'Different products.<br><em>A clearer experience.</em>',description:'At Gaj, the journey expanded across learning, commerce, and operations—making complex tasks easier to navigate.',tags:['Gajino','Gajmarket','Warehouse management'],lead:'From learning experiences to the systems behind them.',challenge:'Improve distinct user journeys across educational engagement, B2B purchasing, and warehouse operations.',role:'Redesigning interaction flows, applying gamification, and designing operational dashboards and paperless procurement experiences.',projects:[['Gajino','Redesigned gamification experiences, with a 12% increase in dwell time.'],['Gajmarket','Improved the B2B purchasing flow, reducing task completion time by up to 16%.'],['Operations & procurement','Designed a Material Design-based WMS dashboard and paperless B2B procurement experiences.']],outcome:'Measurable improvements in engagement and purchasing efficiency, alongside clearer operational interfaces.',metrics:[['+12%','Dwell time · Gajino'],['Up to 16%','Less time · B2B purchasing']]},
    fa:{eyebrow:'۰۲ / تجربه در مقیاس بزرگ‌تر',title:'محصول‌های متفاوت.<br><em>تجربه‌ای روشن‌تر.</em>',description:'در گاج، مسیر از آموزش به تجارت و عملیات گسترش پیدا کرد؛ با تمرکز بر ساده‌تر کردن کارهای پیچیده.',tags:['گاجینو','گاج‌مارکت','مدیریت انبار'],lead:'از تجربهٔ یادگیری تا سیستم‌های پشت آن.',challenge:'بهبود مسیر کاربران در تعامل آموزشی، خرید B2B و عملیات انبار.',role:'بازطراحی جریان‌های تعاملی، استفاده از گیمیفیکیشن، طراحی داشبوردهای عملیاتی و تجربهٔ تأمین بدون کاغذ.',projects:[['گاجینو','بازطراحی تجربهٔ گیمیفیکیشن با افزایش ۱۲٪ در زمان حضور کاربران.'],['گاج‌مارکت','بهبود جریان خرید B2B با کاهش تا ۱۶٪ در زمان انجام کار.'],['عملیات و تأمین','طراحی داشبورد WMS مبتنی بر Material Design و تجربهٔ تأمین B2B بدون کاغذ.']],outcome:'بهبود قابل‌اندازه‌گیری تعامل و سرعت خرید، همراه با رابط‌های روشن‌تر برای عملیات.',metrics:[['+۱۲٪','زمان حضور · گاجینو'],['تا ۱۶٪','کاهش زمان خرید سازمانی']]}},
  {id:'dadekavan',side:'left',until:.13,type:'work',name:'Dadekavan',position:[510,800],marker:[480,960],zoom:1.08,year:'2023',initial:'D',
    en:{eyebrow:'03 / DIFFERENT SHORES',title:'New teams.<br><em>Wider horizons.</em>',description:'Remote collaboration and international projects brought new perspectives, new constraints, and new ways of working.',tags:['Remote collaboration','Responsive web','International projects'],lead:'Working across distances, designing across contexts.',challenge:'Adapt web experiences to different project needs while collaborating remotely.',role:'Responsive web and landing-page design, working with agile teams on international projects.',projects:[['Responsive experiences','Designed landing pages and web interfaces that adapt across screen sizes.'],['Remote teamwork','Collaborated within agile workflows on international projects.']],outcome:'A broader perspective on collaboration, responsive interfaces, and designing in different project contexts.'},
    fa:{eyebrow:'۰۳ / افق‌های تازه',title:'تیم‌های تازه.<br><em>افق‌های وسیع‌تر.</em>',description:'همکاری ریموت و پروژه‌های بین‌المللی، دیدگاه‌ها، محدودیت‌ها و شیوه‌های تازه‌ای از کار کردن را به مسیرم اضافه کردند.',tags:['همکاری ریموت','وب واکنش‌گرا','پروژه‌های بین‌المللی'],lead:'همکاری از فاصله‌های دور، طراحی در زمینه‌های متفاوت.',challenge:'تطبیق تجربه‌های وب با نیاز پروژه‌های مختلف در همکاری ریموت.',role:'طراحی وب واکنش‌گرا و لندینگ‌پیج، همکاری با تیم‌های اجایل در پروژه‌های بین‌المللی.',projects:[['تجربه‌های واکنش‌گرا','طراحی لندینگ‌پیج و رابط وب برای اندازه‌های مختلف صفحه.'],['همکاری ریموت','همکاری در فرایندهای اجایل برای پروژه‌های بین‌المللی.']],outcome:'دیدگاهی گسترده‌تر دربارهٔ همکاری، رابط‌های واکنش‌گرا و طراحی در زمینه‌های مختلف.'}},
  {id:'odcc',type:'work',name:'ODCC',position:[1150,1020],marker:[1150,1140],zoom:1.05,year:'2024 — 2025',initial:'O',
    en:{eyebrow:'04 / SYSTEMS THAT CONNECT',title:'From paper trails<br>to <em>clearer paths.</em>',description:'At ODCC, I helped turn paper-based workflows into digital experiences and build a consistent design foundation.',tags:['Design systems','Digital workflows','Material Design'],lead:'Making complex processes easier to work through.',challenge:'Translate paper-based processes into usable digital workflows with a consistent interface.',role:'Established a Material Design-based design system and designed a product from early sketches to final interfaces.',projects:[['A consistent foundation','Built a design system based on Material Design.'],['Paper to product','Digitized paper workflows and took a product from initial sketches to final design.']],outcome:'Employees could send a suggestion to the CEO anonymously or choose to include their name.',metrics:[['Up to 35%','Improvement in task success']]},
    fa:{eyebrow:'۰۴ / ساختن نظم در فرایندها',title:'از مسیرهای کاغذی<br>به <em>تجربه‌ای روشن‌تر.</em>',description:'در ODCC، روی تبدیل فرایندهای کاغذی به تجربه‌های دیجیتال و ساختن یک پایهٔ هماهنگ برای طراحی کار کردم.',tags:['دیزاین سیستم','گردش‌کار دیجیتال','Material Design'],lead:'ساده‌تر کردن عبور از فرایندهای پیچیده.',challenge:'تبدیل فرایندهای کاغذی به گردش‌کار دیجیتالِ قابل استفاده با رابطی هماهنگ.',role:'ساخت دیزاین سیستم مبتنی بر Material Design و طراحی یک محصول از اسکچ‌های اولیه تا رابط نهایی.',projects:[['پایه‌ای هماهنگ','ساخت دیزاین سیستم بر اساس Material Design.'],['از کاغذ تا محصول','دیجیتالی‌کردن فرایندهای کاغذی و طراحی محصول از اسکچ تا خروجی نهایی.']],outcome:'کارکنان می‌توانستند پیشنهادشان را با نام خود یا ناشناس برای مدیرعامل بفرستند.',metrics:[['تا ۳۵٪','بهبود نرخ موفقیت انجام کار']]}},
  {id:'military',type:'break',name:'Military service',label:{en:'Military service',fa:'سربازی'},position:[1420,1290],marker:[1405,1300],zoom:.97,initial:'↟',
    en:{eyebrow:'05 / MILITARY SERVICE · CAREER BREAK',title:'A pause<br>in <em>the journey.</em>',description:'A chapter away from product design for military service. The ship docks, and the journey continues on foot toward the next professional chapter.',tags:['Military service','A transition']},
    fa:{eyebrow:'۰۵ / سربازی · وقفهٔ کاری',title:'مکثی کوتاه<br>در <em>مسیر سفر.</em>',description:'وقفه‌ای در مسیر کاری برای خدمت سربازی. کشتی در اسکله می‌ماند و مسیر، پیاده به سمت فصل کاری بعدی ادامه پیدا می‌کند.',tags:['خدمت سربازی','عبور به فصل بعد']}},
  {id:'sanaap',type:'work',current:true,name:'Sanaap',position:[1250,1510],marker:[1285,1530],zoom:1.02,year:'NOW',initial:'S',
    en:{eyebrow:'06 / SANAAP · PRODUCT DESIGNER',title:'Property claims.<br><em>Design systems.</em>',description:'I designed 60 workflows for a claims prototype and led a Figma library migration that cut Button variants by 96%.',tags:['Enterprise UX','Design systems']},
    fa:{eyebrow:'۰۶ / سناپ · طراح محصول',title:'ارزیابی خسارت و<br><em>دیزاین‌سیستم</em>',description:'۶۰ جریان کاری برای پروتوتایپ اموال طراحی کردم و بازطراحی کتابخانهٔ فیگما را هدایت کردم که تعداد واریانت‌های دکمه را ۹۶٪ کاهش داد.',tags:['طراحی محصول','دیزاین‌سیستم']}},
  {id:'road',type:'outro',name:'On the road',stop:3.52,position:[1190,1840],zoom:1.05,
    en:{eyebrow:'07 / STILL EXPLORING',title:'New roads.<br><em>The same curiosity.</em>',description:'Each chapter adds something to the way I design. The road ahead is an invitation to keep exploring, learning, and building.',tags:['Research','Interaction design','Design systems']},
    fa:{eyebrow:'۰۷ / ادامهٔ کشف',title:'مسیرهای تازه.<br><em>همان کنجکاوی.</em>',description:'هر فصل چیزی به نگاه من در طراحی اضافه می‌کند. مسیر پیش رو، فرصتی برای ادامهٔ کشف، یادگیری و ساختن است.',tags:['تحقیق','طراحی تعامل','دیزاین سیستم']}},
  {id:'contact',type:'contact',name:'Next chapter',label:{en:'Next chapter',fa:'فصل بعدی'},position:[1000,2110],marker:[1000,2130],zoom:1.05,
    en:{eyebrow:'08 / THE NEXT DESTINATION',title:'The next chapter<br><em>could be ours.</em>',description:'Have a product challenge in mind? Let’s talk about where we could go together.',tags:[]},
    fa:{eyebrow:'۰۸ / مقصد بعدی',title:'فصل بعدی<br><em>می‌تواند متعلق به ما باشد.</em>',description:'مسئله‌ای برای طراحی محصول در ذهن داری؟ بیایید دربارهٔ مسیر بعدی با هم گفت‌وگو کنیم.',tags:[]}}
];

// Project images: the first one is the journal cover, the rest fill the gallery.
const projectImages = {
  gaj:[
    {url:'/images/gaj-market-desktop.webp',thumb:'/images/gaj-market-desktop-small.webp',caption_en:'Gaj Market admin panel for orders and inventory',caption_fa:'پنل مدیریت سفارش و موجودی گاج‌مارکت'},
    {url:'/images/gaj-market-mobile.webp',thumb:'/images/gaj-market-mobile-small.webp',caption_en:'Mobile version for warehouse staff',caption_fa:'نسخهٔ موبایل برای کارکنان انبار'}
  ],
  oteacher:[
    {url:'/images/oteacher-dashboard.webp',thumb:'/images/oteacher-dashboard-small.webp',caption_en:'Learner profile in the B2B dashboard',caption_fa:'پروفایل زبان‌آموز در داشبورد سازمانی'},
    {url:'/images/oteacher-users.webp',thumb:'/images/oteacher-users-small.webp',caption_en:'Managing employees and their access',caption_fa:'مدیریت کارمندان و دسترسی‌ها'},
    {url:'/images/oteacher-wireframes.webp',thumb:'/images/oteacher-wireframes-small.webp',caption_en:'Early mobile wireframes',caption_fa:'وایرفریم‌های اولیهٔ موبایل'},
    {url:'/images/oteacher-overview.webp',thumb:'/images/oteacher-overview-small.webp',caption_en:'Main screens on desktop and mobile',caption_fa:'صفحه‌های اصلی در دسکتاپ و موبایل'}
  ],
  dadekavan:[
    {url:'/images/ez-trading-mockup.webp',thumb:'/images/ez-trading-mockup-small.webp',caption_en:'EZ Trading landing page',caption_fa:'لندینگ‌پیج EZ Trading'},
    {url:'/images/ez-trading-home.webp',thumb:'/images/ez-trading-home-small.webp',caption_en:'EZ Trading: first screen',caption_fa:'EZ Trading، صفحهٔ اول'},
    {url:'/images/monchify-mobile.webp',thumb:'/images/monchify-mobile-small.webp',caption_en:'Monchify event planner on mobile',caption_fa:'اپلیکیشن برنامه‌ریزی رویداد Monchify در موبایل'},
    {url:'/images/monchify-event.webp',thumb:'/images/monchify-event-small.webp',caption_en:'Monchify: invitation and guest list',caption_fa:'Monchify، دعوت‌نامه و فهرست مهمان‌ها'}
  ],
  odcc:[
    {url:'/images/odcc-guesthouse.webp',thumb:'/images/odcc-guesthouse-small.webp',caption_en:'Guesthouse reservation system',caption_fa:'سامانهٔ رزرو مهمانسرا'},
    {url:'/images/odcc-suggestions.webp',thumb:'/images/odcc-suggestions-small.webp',caption_en:'Suggestion system for writing to the CEO',caption_fa:'سامانهٔ ارتباط با مدیریت'},
    {url:'/images/odcc-suggestions-inbox.webp',thumb:'/images/odcc-suggestions-inbox-small.webp',caption_en:'Message inbox and sent confirmation',caption_fa:'صندوق پیام‌ها و تأیید ارسال'},
    {url:'/images/odcc-portal.webp',thumb:'/images/odcc-portal-small.webp',caption_en:'Employee portal in light and dark themes',caption_fa:'پورتال کارکنان با پوستهٔ روشن و تیره'},
    {url:'/images/odcc-payslip.webp',thumb:'/images/odcc-payslip-small.webp',caption_en:'Payslip viewer',caption_fa:'سامانهٔ دریافت فیش حقوقی'},
    {url:'/images/odcc-project-board.webp',thumb:'/images/odcc-project-board-small.webp',caption_en:'Project board',caption_fa:'برد مدیریت پروژه‌ها'}
  ]
};
chapters.forEach(c=>{if(projectImages[c.id])c.images=projectImages[c.id];});

const params = new URLSearchParams(location.search);
const preview = false;
const display = {};
const seo = {title_en:document.title,title_fa:'مهدی ربیعی | سفر یک طراح محصول'};
const LAST = chapters.length - 1;
const pad = n => String(n).padStart(2, '0');
const isWork = i => chapters[i]?.type === 'work';
const track = document.querySelector('#scroll-track');
if (preview || track.children.length !== chapters.length || [...track.children].some((el, i) => el.id !== chapters[i].id)) {
  track.innerHTML = chapters.map(c => `<section id="${esc(c.id)}" aria-label="${esc(c.name)}"></section>`).join('');
}
const pathLang = params.has('fa') ? 'fa' : 'en';
const pathWork = params.get('open');
const baseUrl = l => l === 'fa' ? '/?fa' : '/';
const workUrl = (l,id) => baseUrl(l)+(l==='fa'?'&':'?')+'open='+encodeURIComponent(id)+(id==='sanaap'&&new URLSearchParams(location.search).get('study')==='system'?'&study=system':'');
const setUrl = url => history.replaceState(null,'',url);
const firstOf = (...types) => chapters.find(c => types.includes(c.type));

const analytics = {open(){},depth(){}};
let lang = 'en';
if (pathLang) lang = pathLang; else try { lang = localStorage.getItem('atlas-language') === 'fa' ? 'fa' : 'en'; } catch {}
let reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let current = -1, phase = 0, lastTrigger = null, drawerChapter = null, drawerScroll = 0;
let width = innerWidth, height = innerHeight, camera = null, running = false, dirty = true;
const world = $('#world'), journal = $('#journal'), copy = $('#scene-copy');
const navIndexes = chapters.flatMap((c,i)=>['intro','outro'].includes(c.type)?[]:[i]);
const paths = ['sea','walk','road','air'].map(n => ({path:$('#'+n+'-path'),traveled:$('#'+n+'-traveled')}));
paths.forEach(p => {p.length=p.path.getTotalLength();p.traveled.style.strokeDasharray=p.length;p.traveled.style.strokeDashoffset=p.length;});
function nearestOn(path,point){let best=0,dist=Infinity;for(let i=0;i<=600;i++){const p=path.path.getPointAtLength(path.length*i/600);const d=(p.x-point[0])**2+(p.y-point[1])**2;if(d<dist){dist=d;best=i/600;}}return{f:best,d:dist};}
// Each chapter maps to a point along the whole route: 0–1 by sea, 1–2 on foot, 2–3 by road, 3–4 under the canopy.
const stops=chapters.map(c=>{if(c.type==='intro')return 0;if(c.stop!=null)return c.stop;const pt=c.marker||c.position;let best={g:0,d:Infinity};paths.forEach((p,k)=>{const r=nearestOn(p,pt);if(r.d<best.d)best={g:k+r.f,d:r.d};});return best.g;});
const markers=chapters.flatMap((c,i)=>c.marker?[{c,i,el:null}]:[]);
const nav = $('#chapter-nav');

function labelFor(i){return chapters[i].label?.[lang]||chapters[i].name;}
function buildMarkers(){
  $('#map-markers').replaceChildren();
  markers.forEach(m=>{const el=document.createElement('button');el.type='button';const opens=isWork(m.i)||m.c.type==='contact';el.className='map-marker'+(opens?' opens':'');el.setAttribute('aria-label',opens?`${labelFor(m.i)} — ${ui[lang][isWork(m.i)?'explore':'conversation']}`:labelFor(m.i));el.innerHTML=`<span class="marker-dot"></span><span class="marker-label"><strong>${labelFor(m.i).toUpperCase()}</strong><small>${pad(m.i)} / ${(m.c[lang].eyebrow||'').split(' / ')[1] || ''}</small>${opens?`<span class="marker-action">${ui[lang][isWork(m.i)?'explore':'conversation']}${arrow}</span>`:''}</span>`;el.addEventListener('click',()=>{if(isWork(m.i)||m.c.type==='contact')openJournal(m.i,el);else jump(m.i);});$('#map-markers').append(el);m.el=el;});
}
function buildNav(){nav.innerHTML=navIndexes.map(i=>`<button type="button" data-index="${i}" aria-label="${labelFor(i)}">${labelFor(i)}</button>`).join('');nav.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>jump(Number(b.dataset.index))));}
function resumeButton(){const url=safeUrl(contact.resumeUrl||'');return url?`<a class="button outline" href="${esc(url)}" download>${ui[lang].resumeAction}${download}</a>`:'';}
function actionsFor(i){
  const t=chapters[i].type;
  if(t==='intro')return `<button class="button" data-jump="${Math.min(i+1,LAST)}">${ui[lang].begin}${arrow}</button>${resumeButton()}`;
  if(t==='work')return `<button class="button outline" data-journal="${i}">${ui[lang].read}${external}</button>`;
  if(t==='contact')return `<button class="button" data-journal="${i}">${ui[lang].conversation}${arrow}</button>${contact.linkedin?`<a class="button outline" href="${esc(contact.linkedin)}" target="_blank" rel="noopener noreferrer">${ui[lang].link}${external}</a>`:''}${resumeButton()}`;
  if(i===LAST)return '';
  return `<button class="text-button" data-jump="${i+1}">${ui[lang].next}${arrow}</button>`;
}
function updateCopy(i,animate=true){
  queueMicrotask(compassLabel);
  if(animate&&!reduced)copy.classList.add('switching');
  const apply=()=>{const c=chapters[i][lang];$('#chapter-number').textContent=c.eyebrow;$('#scene-title').innerHTML=c.title;$('#scene-description').textContent=c.description;$('#scene-actions').innerHTML=actionsFor(i);$('#chapter-tags').innerHTML=(c.tags||[]).map(t=>`<span>${t}</span>`).join('');$('#scene-actions').querySelectorAll('[data-jump]').forEach(b=>b.addEventListener('click',()=>jump(+b.dataset.jump)));$('#scene-actions').querySelectorAll('[data-journal]').forEach(b=>b.addEventListener('click',()=>openJournal(+b.dataset.journal,b)));copy.classList.remove('switching');};
  clearTimeout(updateCopy.timer);if(animate&&!reduced)updateCopy.timer=setTimeout(apply,150);else apply();
  $('#coordinate-index').textContent=pad(i)+' / '+pad(LAST);
  $('#coordinate-label').textContent=i===0?ui[lang].sketch:chapters[i].name.toUpperCase();
  // Working dates beside the chapter name (admin: «فصل‌ها و نقشه» › نمایش تاریخ).
  const year=display.showDates!==false&&i>0?String(chapters[i].year||'').trim():'';const yearText=lang==='fa'&&/^now$/i.test(year)?'اکنون':year;
  $('#coordinate-date').textContent=yearText;$('#coordinate-date').hidden=!yearText;$('.coordinate-date-rule').hidden=!yearText;
  $('#scroll-hint').style.opacity=i===0?'1':'0';
  nav.querySelectorAll('button').forEach(b=>{const active=+b.dataset.index===i;b.classList.toggle('active',active);active?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current');});
  markers.forEach(m=>m.el.classList.toggle('active',m.i===i));
  if(width<=760){const b=nav.querySelector(`[data-index="${i}"]`);if(b)nav.scrollTo({left:Math.max(0,b.offsetLeft-nav.offsetLeft-30),behavior:reduced?'instant':'smooth'});}
}
function setLanguage(value){
  const changed=value!==lang;lang=value;if(seo?.['title_'+lang])document.title=seo['title_'+lang];if(changed||!pathLang){const open=journal.open&&drawerChapter!==null&&isWork(drawerChapter);setUrl((open?workUrl(lang,chapters[drawerChapter].id):baseUrl(lang))+(open?'':location.hash));}document.documentElement.lang=lang;document.documentElement.dir='ltr';document.body.classList.toggle('fa',lang==='fa');
  try{localStorage.setItem('atlas-language',lang);}catch{}
  $('#lang-en').setAttribute('aria-pressed',lang==='en');$('#lang-fa').setAttribute('aria-pressed',lang==='fa');
  document.querySelectorAll('[data-journal-lang]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.journalLang===lang));
  document.querySelectorAll('[data-t]').forEach(el=>el.textContent=ui[lang][el.dataset.t]);
  $('#close-journal').setAttribute('aria-label',ui[lang].close);compassLabel();$('#motion-toggle').querySelector('span').textContent=reduced?ui[lang].motionOff:ui[lang].motion;
  buildMarkers();buildNav();updateCopy(Math.max(current,0),false);if(journal.open&&drawerChapter!==null)renderJournal(drawerChapter);dirty=true;requestTick();
}
const sections=[...track.children];let tops=[];
const reach=chapters.slice(1).map((c,i)=>{const a=chapters[i];return Math.hypot(c.position[0]-a.position[0],c.position[1]-a.position[1])*(c.zoom+a.zoom)/2;});
const mean=reach.reduce((a,b)=>a+b,0)/reach.length;
reach.forEach((d,i)=>sections[i].style.setProperty('--leg',clamp(d/mean,.75,1.4).toFixed(3)));
function measure(){tops=sections.map(el=>el.offsetTop);}
function chapterAt(y){
  if(y<=tops[0])return 0;
  for(let i=0;i<LAST;i++)if(y<tops[i+1])return i+(y-tops[i])/(tops[i+1]-tops[i]);
  return LAST;
}
measure();new ResizeObserver(()=>{measure();dirty=true;requestTick();}).observe(track);
function jump(i){if(journal.open){closeJournal(()=>jump(i));return;}window.scrollTo({top:tops[i],behavior:reduced?'instant':'smooth'});history.replaceState(null,'','#'+chapters[i].id);}
function esc(s){return String(s??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));}
function safeUrl(u){return /^(https?:|mailto:|tel:|\/)/i.test(u)?u:'';}
function contactLinks(){
  const digits=v=>v.replace(/[^\d+]/g,''),handle=v=>v.replace(/^@/,'');
  const items=[
    ['email',contact.email,v=>'mailto:'+v],
    ['phone',contact.phone,v=>'tel:'+digits(v)],
    ['telegram',contact.telegram,v=>/^https?:/i.test(v)?v:'https://t.me/'+handle(v)],
    ['whatsapp',contact.whatsapp,v=>/^https?:/i.test(v)?v:'https://wa.me/'+digits(v).replace('+','')],
    ['link',contact.linkedin,v=>v],['dribbble',contact.dribbble,v=>v],['behance',contact.behance,v=>v]
  ].filter(x=>x[1]);
  return items.map(([k,v,href])=>{const url=safeUrl(href(v));if(!url)return '';const ext=/^https?:|^\/uploads|\.pdf$/i.test(url);return `<a class="contact-link" href="${esc(url)}"${ext?' target="_blank" rel="noopener noreferrer"':''}><span>${ui[lang][k]}</span><strong dir="ltr">${esc(k==='resume'?'PDF':k==='link'||k==='dribbble'||k==='behance'?url.replace(/^https?:\/\/(www\.)?/,'').replace(/\/$/,''):v)}</strong></a>`;}).join('');
}
function renderContact(i){
  journal.dataset.theme='dune';
  const t=ui[lang];
  $('#journal-content').innerHTML=`<div class="journal-inner"><div class="journal-kicker"><span>${t.chapter} ${pad(i)}</span><span>${t.end}</span></div><h2 id="journal-title">${t.contactTitle}</h2><p class="journal-lead">${t.contactLead}</p><section class="journal-section"><div class="contact-links">${contactLinks()}</div><div class="contact-resume">${resumeButton()}</div></section></div>`;
}
const cases = {gaj:['Gaj-Market-2219ec314dff80a2b930f145098a0d26','Gaj Market'],odcc:['Suggestion-System-20f9ec314dff813dacfec55cf82959cb','ODCC']};
function renderJournal(i){
  if(chapters[i].id==='sanaap'){journal.dataset.theme='dune';return sanaap(document.querySelector('#journal-content'),lang,()=>jump(i+1));}
  if(chapters[i].type==='contact')return renderContact(i);
  const c=chapters[i], d=c[lang];
  journal.dataset.theme=c.theme||'dune';
  const images=(c.images||[]).filter(im=>safeUrl(im.url));
  const caption=im=>im['caption_'+lang]||'';
  const figure=(im,cls,src,loading)=>`<figure${cls}><a href="${esc(im.url)}" target="_blank" rel="noopener"><img src="${esc(src)}" alt="${esc(caption(im)||c.name)}" loading="${loading}" decoding="async"></a>${caption(im)?`<figcaption>${esc(caption(im))}</figcaption>`:''}</figure>`;
  const [coverImage,...rest]=images;
  const cover=coverImage?figure(coverImage,' class="journal-photo"',coverImage.url,'eager'):`<div class="journal-cover" aria-hidden="true"><span class="cover-letter">${c.initial||c.name.charAt(0)}</span><span class="cover-dots"></span><span class="cover-code">MAHDI RABEIE / ${c.name.toUpperCase()} / ${String(i).padStart(2,'0')}</span></div>`;
  const gallery=rest.length?`<section class="journal-section"><h3>${ui[lang].gallery}</h3><div class="journal-gallery">${rest.map(im=>figure(im,'',safeUrl(im.thumb||'')||im.url,'lazy')).join('')}</div></section>`:'';
  $('#journal-content').innerHTML=`<div class="journal-inner"><div class="journal-kicker"><span>${ui[lang].chapter} ${String(i).padStart(2,'0')}</span><span>${c.current?ui[lang].currently:(c.year||'')}</span></div><h2 id="journal-title">${c.name}</h2><p class="journal-lead">${d.lead||''}</p><div class="journal-tags">${(d.tags||[]).map(t=>`<span>${t}</span>`).join('')}</div>${cover}<section class="journal-section"><h3>${ui[lang].challenge}</h3><p>${d.challenge}</p></section><section class="journal-section"><h3>${ui[lang].role}</h3><p>${d.role}</p></section><section class="journal-section"><h3>${ui[lang].process}</h3>${(d.projects||[]).map(p=>`<article class="project-note"><h4>${p[0]}</h4><p>${p[1]}</p></article>`).join('')}</section>${gallery}${d.metrics?.length?`<div class="metric-row">${d.metrics.map(m=>`<div class="metric"><strong>${m[0]}</strong><span>${m[1]}</span></div>`).join('')}</div>`:''}<section class="journal-section"><h3>${ui[lang].outcome}</h3><p>${d.outcome}</p></section><div class="journal-footer"><span>MAHDI RABEIE / ${String(i).padStart(2,'0')}</span><button class="journal-next" id="journal-next">${ui[lang].open}${arrow}</button></div></div>`;
  if(cases[c.id]){
    const [slug,name]=cases[c.id], a=document.createElement('a');
    a.href='https://quickest-baryonyx-f5b.notion.site/'+slug;
    a.textContent=lang==='fa'?'مطالعهٔ پروژه در نوشن (انگلیسی)':name+' case study on Notion';
    a.className='button'; a.target='_blank'; a.rel='noopener noreferrer';
    $('.journal-footer').before(a);
  }
  $('#journal-next').addEventListener('click',()=>jump(Math.min(i+1,LAST)));
}
function openJournal(i,trigger){
  if(isWork(i)&&!journal.open){setUrl(workUrl(lang,chapters[i].id));document.title=`${labelFor(i)} — ${seo?.['title_'+lang]||document.title}`;}
  if(journal.open)return;
  lastTrigger=trigger;drawerChapter=i;drawerScroll=scrollY;renderJournal(i);analytics.open(i);
  const gutter=innerWidth-document.documentElement.clientWidth;
  document.body.style.position='fixed';document.body.style.top=`-${drawerScroll}px`;document.body.style.width='100%';document.body.style.paddingRight=`${gutter}px`;
  journal.classList.remove('closing');journal.showModal();$('#scroll-sheet').scrollTop=0;$('#close-journal').focus({preventScroll:true});
}
function restoreScroll(){
  if(new URLSearchParams(location.search).has('open')){setUrl(baseUrl(lang)+(drawerChapter!==null?'#'+chapters[drawerChapter].id:''));if(seo?.['title_'+lang])document.title=seo['title_'+lang];}document.body.style.position='';document.body.style.top='';document.body.style.width='';document.body.style.paddingRight='';window.scrollTo({top:drawerScroll,behavior:'instant'});drawerChapter=null;lastTrigger?.focus({preventScroll:true});dirty=true;requestTick();}
// The scroll rolls back to its middle before the dialog closes; `then` runs once the page is scrollable again.
let afterClose=null;
function closeJournal(then){
  if(!journal.open)return;
  if(typeof then==='function')afterClose=then;
  if(journal.classList.contains('closing'))return;
  if(reduced){journal.close();return;}
  journal.classList.add('closing');setTimeout(()=>journal.close(),560);
}
journal.addEventListener('cancel',e=>{e.preventDefault();closeJournal();});
journal.addEventListener('close',()=>{journal.classList.remove('closing');restoreScroll();const run=afterClose;afterClose=null;run?.();});
journal.addEventListener('click',e=>{const r=journal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeJournal();});
$('#close-journal').addEventListener('click',()=>closeJournal());
// At the start the compass jumps to the end of the journey; anywhere else it returns to the start.
function atStart(){return Math.max(current,0)===0;}
function compassLabel(){const t=atStart()?ui[lang].toEnd:ui[lang].toStart;$('#compass').setAttribute('aria-label',t);$('#compass').title=t;}
$('#compass').addEventListener('click',()=>jump(atStart()?LAST:0));
$('#lang-en').addEventListener('click',()=>setLanguage('en'));$('#lang-fa').addEventListener('click',()=>setLanguage('fa'));
document.querySelectorAll('[data-journal-lang]').forEach(b=>b.addEventListener('click',()=>setLanguage(b.dataset.journalLang)));
$('#motion-toggle').addEventListener('click',()=>{reduced=!reduced;document.body.classList.toggle('reduced',reduced);$('#motion-toggle').setAttribute('aria-pressed',reduced);$('#motion-toggle').querySelector('span').textContent=reduced?ui[lang].motionOff:ui[lang].motion;dirty=true;requestTick();});
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{if(a.hasAttribute('data-open-contact')){e.preventDefault();openJournal(chapters.findIndex(c=>c.type==='contact'),a);return;}const i=chapters.findIndex(c=>'#'+c.id===a.getAttribute('href'));if(i>=0){e.preventDefault();jump(i);}}));

function getTarget(p){
  const first=Math.floor(p),next=Math.min(first+1,LAST),t=glide(p-first),mobile=width<=760;
  let x=lerp(chapters[first].position[0],chapters[next].position[0],t),y=lerp(chapters[first].position[1],chapters[next].position[1],t);
  const base=mobile?Math.min(width/590,height/890):Math.min(width/1350,height/780);
  let scale=lerp(chapters[first].zoom,chapters[next].zoom,t)*base;
  if(p<1){scale=lerp(mobile?base*.83:Math.max(width/1600,height/1050),chapters[1].zoom*base,ease(p));}
  const introWeight=1-clamp(p);
  const cx=lerp(width*(mobile?.62:.70),width*.53,introWeight),cy=lerp(height*(mobile?.70:.59),height*(mobile?.65:.56),introWeight);
  return{x,y,scale,cx,cy};
}
// Growing up at sea: swim to the first stop, raft to the second, small boat to the third, then the ship.
// The change happens in the harbour, while the scene is holding there.
const crafts=['swimmer','raft','boat','ship'].map(n=>$('#ship .craft-'+n));
let craftStage=-1,levelTimer=0,restTimer=0;
function placeCraft(p){
  const stage=clamp(Math.floor(p+.1),0,3);
  $('.ship-wake').style.opacity=.7*clamp((p-1)/2.5);
  if(stage===craftStage)return;
  const from=craftStage;craftStage=stage;
  crafts.forEach((el,k)=>{el.getAnimations().forEach(a=>{if(a.id==='level')a.cancel();});el.style.opacity=k===stage?1:0;el.classList.toggle('on',k===stage);});
  clearTimeout(levelTimer);$('#levelup').replaceChildren();document.body.classList.remove('leveling');
  if(from>=0&&stage>from&&!reduced)levelUp(crafts[from],crafts[stage]);
}
function levelUp(before,after){

  const T=760,white='brightness(0) invert(1)',plain='brightness(1) invert(0)';
  const play=(el,frames,o={})=>el.animate(frames,{duration:T,fill:'backwards',id:'level',...o});
  // the old craft turns white, then the two outlines trade places faster and faster
  play(before,[
    {opacity:1,filter:plain,scale:'1',offset:0},{opacity:1,filter:white,scale:'1.06',offset:.2},
    {opacity:1,filter:white,scale:'.95',offset:.279},{opacity:0,filter:white,scale:'.95',offset:.28},{opacity:0,filter:white,offset:.359},
    {opacity:1,filter:white,scale:'1.05',offset:.36},{opacity:1,filter:white,offset:.419},{opacity:0,filter:white,offset:.42},
    {opacity:0,filter:white,offset:.469},{opacity:1,filter:white,scale:'1.1',offset:.47},{opacity:1,filter:white,offset:.509},{opacity:0,filter:white,offset:.51},{opacity:0,offset:1}]);
  play(after,[
    {opacity:0,filter:white,scale:'.7',offset:0},{opacity:0,filter:white,scale:'.72',offset:.279},{opacity:1,filter:white,scale:'.74',offset:.28},{opacity:1,filter:white,offset:.359},
    {opacity:0,filter:white,offset:.36},{opacity:0,filter:white,scale:'.82',offset:.419},{opacity:1,filter:white,scale:'.84',offset:.42},{opacity:1,filter:white,offset:.469},{opacity:0,filter:white,offset:.47},{opacity:0,filter:white,scale:'.9',offset:.509},
    {opacity:1,filter:white,scale:'.95',offset:.51},{opacity:1,filter:white,scale:'1.32',offset:.62,easing:'ease-out'},{opacity:1,filter:plain,scale:'.94',offset:.8},{opacity:1,filter:plain,scale:'1',offset:1}]);
  const fx=$('#levelup'),add=(cls,frames,o)=>{const el=document.createElement('i');el.className=cls;fx.append(el);play(el,frames,{fill:'forwards',...o});return el;};
  add('lv-glow',[{opacity:0,scale:'.3'},{opacity:.9,scale:'1',offset:.5},{opacity:0,scale:'1.5'}],{});
  add('lv-ring',[{opacity:1,scale:'.2'},{opacity:0,scale:'1'}],{delay:T*.5,duration:750,easing:'cubic-bezier(.1,.7,.3,1)'});
  add('lv-ring thin',[{opacity:.9,scale:'.2'},{opacity:0,scale:'1.4'}],{delay:T*.56,duration:900,easing:'cubic-bezier(.1,.7,.3,1)'});
  for(let k=0;k<16;k++){
    const a=k/16*Math.PI*2+(k%2)*.12,r=k%2?104:72,x=Math.cos(a),y=Math.sin(a);
    // light gathers first, then bursts
    if(k%2)add('lv-spark small',[{opacity:0,translate:`${x*80}px ${y*80}px`},{opacity:1,offset:.4},{opacity:0,translate:`${x*8}px ${y*8}px`}],{duration:T*.5,delay:k*10,easing:'ease-in'});
    add('lv-spark'+(k%2?' small':''),[{opacity:1,translate:`${x*14}px ${y*14}px`,scale:'.4',rotate:'0deg'},{opacity:1,scale:'1.2',offset:.4},{opacity:0,translate:`${x*r}px ${y*r}px`,scale:'.3',rotate:'120deg'}],{delay:T*.52,duration:820+k%3*90,easing:'cubic-bezier(.1,.75,.3,1)'});
  }
  document.body.classList.add('leveling');
  levelTimer=setTimeout(()=>{fx.replaceChildren();document.body.classList.remove('leveling');},T*.56+1750);
}
// Strokes run at full pace while the visitor scrolls and ease off when the page rests.
function pace(rate){crafts.forEach(el=>el.getAnimations().forEach(a=>{if(a.animationName==='row')a.playbackRate=rate;}));}
window.addEventListener('scroll',()=>{pace(1);clearTimeout(restTimer);restTimer=setTimeout(()=>pace(.45),500);},{passive:true});
function interpolateStops(p,stops){const i=Math.min(Math.floor(p),stops.length-2);return lerp(stops[i],stops[i+1],glide(p-i));}
function placeVehicle(el,path,f,rotate=false){const d=path.length*clamp(f),pt=path.path.getPointAtLength(d),p2=path.path.getPointAtLength(Math.min(path.length,d+3)),p1=path.path.getPointAtLength(Math.max(0,d-3));const angle=Math.atan2(p2.y-p1.y,p2.x-p1.x)*180/Math.PI;el.style.left=pt.x+'px';el.style.top=pt.y+'px';el.style.transform=`translate(-50%,${el.id==='ship'?'-50%':el.id==='motorcycle'?'-85%':'-94%'}) rotate(${rotate?angle+90:0}deg)`;if(el.id==='ship')el.style.setProperty('--turn',angle+90+'deg');const flip={motorcycle:'img',soldier:'svg',paraglider:'.glider-sway'}[el.id];if(flip&&Math.abs(p2.x-p1.x)>.2)el.querySelector(flip).style.scale=p2.x<p1.x?'-1 1':'1 1';return pt;}
// Walk cycle: thighs and shins swing in opposite phase, arms counter-swing.
const limbs=['a','b'].map(k=>({leg:$(`#soldier [data-leg="${k}"]`),shin:$(`#soldier [data-leg="${k}"] .shin`),arm:$(`#soldier [data-arm="${k}"]`),fore:$(`#soldier [data-arm="${k}"] .fore`)}));
function poseSoldier(t){limbs.forEach((l,k)=>{const s=Math.sin(t+k*Math.PI),c=Math.cos(t+k*Math.PI);
  l.leg.setAttribute('transform',`rotate(${-26*s} 60 100)`);l.shin.setAttribute('transform',`rotate(${6+34*Math.max(0,c)} 60 134)`);
  l.arm.setAttribute('transform',`rotate(${24*s} 60 56)`);l.fore.setAttribute('transform',`rotate(${-18-10*Math.max(0,-s)} 59 80)`);});}
// Scrolling stays native and in the visitor's hands: no speed limit, no pauses, no snapping.
// The scene only rounds off wheel steps, catching up in about 0.4 s with a wheel and almost at once under a finger.
const CATCH_UP=matchMedia('(pointer:coarse)').matches?35:125;
let sail=null,sailTime=0;
function follow(goal,now){
  const dt=Math.min(64,now-sailTime||16);sailTime=now;
  if(sail===null||reduced)return sail=goal;
  sail+=(goal-sail)*(1-Math.exp(-dt/CATCH_UP));
  if(Math.abs(goal-sail)<.0006)sail=goal;
  return sail;
}
// Nearly even travel between harbours, only slightly softer at both ends.
const glide=t=>lerp(t,ease(t),.3);
function frame(){
  running=false;
  if(journal.open)return;
  const goal=reduced?Math.round(chapterAt(scrollY)):chapterAt(scrollY),p=follow(goal,performance.now());phase=p;
  const active=Math.round(p);
  if(active!==current){current=active;updateCopy(current);analytics.depth(current);}
  const target=getTarget(reduced?Math.round(p):p),smoothing=1;
  if(!camera)camera={...target};Object.keys(target).forEach(k=>camera[k]=lerp(camera[k],target[k],smoothing));
  const tx=Math.max(width-1600*camera.scale,camera.cx-camera.x*camera.scale),ty=Math.max(height-2400*camera.scale,camera.cy-camera.y*camera.scale);
  world.style.transform=`translate3d(${tx}px,${ty}px,0) scale(${camera.scale})`;
  markers.forEach(m=>{const x=tx+m.c.marker[0]*camera.scale,y=ty+m.c.marker[1]*camera.scale;
    m.el.style.left=x+'px';m.el.style.top=y+'px';
    m.el.classList.toggle('arrived',(q=>q>-.2&&q<(m.c.until||.2))((reduced?Math.round(p):p)-m.i));
    m.el.classList.toggle('label-left',m.c.side==='left'||(x>width*(width<=760?.50:.78)&&!(width>760&&m.el.classList.contains('arrived')&&x+m.el.offsetWidth<width-4+(p===goal?0:60))));
    const excluded=width>760?(x<width*.46||x>width-25||y<120||y>height-130):(y<height*.50||x<22||x>width-25||y>height-110);
    m.el.classList.toggle('hidden',excluded||Math.abs(m.i-p)>2.2);m.el.inert=excluded||Math.abs(m.i-p)>2.2;
  });
  const g=interpolateStops(clamp(p,0,LAST),stops);
  const seaF=clamp(g),walkF=clamp(g-1),roadF=clamp(g-2),airF=clamp(g-3);
  placeVehicle($('#ship'),paths[0],seaF,true);$('#ship').classList.toggle('docked',g>=1);placeCraft(p);
  placeVehicle($('#soldier'),paths[1],walkF);$('#soldier').style.opacity=g>=.97&&g<2.1?String(Math.min(clamp((g-.97)*30),clamp((2.1-g)*8))):'0';
  poseSoldier(reduced?.6:walkF*32);
  placeVehicle($('#motorcycle'),paths[2],roadF);$('#motorcycle').style.opacity=String(Math.min(clamp((g-1.97)*30),clamp((3.05-g)*20)));
  // At the cliff edge the rider leaves the motorcycle and jumps: the canopy opens, then glides across the bay.
  placeVehicle($('#paraglider'),paths[3],airF);$('#paraglider').style.opacity=String(clamp((g-2.99)*20));
  $('#paraglider .canopy').style.transform=`scale(${lerp(.25,1,ease(clamp((g-3)/.16)))},${lerp(.5,1,ease(clamp((g-3)/.1)))})`;
  [seaF,walkF,roadF,airF].forEach((f,i)=>paths[i].traveled.style.strokeDashoffset=paths[i].length*(1-f));
  $('#route-progress').style.width=p/LAST*100+'%';
  const settled=p===goal&&Object.keys(target).every(k=>Math.abs(camera[k]-target[k])<.04);
  // Dropping will-change at rest lets the browser redraw the map at full sharpness.
  world.style.willChange=settled?'auto':'transform';dirty=false;if(!settled)requestTick();
}
function requestTick(){if(!running){running=true;requestAnimationFrame(frame);}}
window.addEventListener('scroll',()=>{dirty=true;requestTick();},{passive:true});
window.addEventListener('resize',()=>{width=innerWidth;height=innerHeight;camera=null;dirty=true;updateCopy(Math.max(0,current),false);requestTick();},{passive:true});
window.matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',e=>{reduced=e.matches;document.body.classList.toggle('reduced',reduced);$('#motion-toggle').setAttribute('aria-pressed',reduced);$('#motion-toggle').querySelector('span').textContent=reduced?ui[lang].motionOff:ui[lang].motion;requestTick();});
setLanguage(lang);document.body.classList.toggle('reduced',reduced);$('#motion-toggle').setAttribute('aria-pressed',reduced);
const art=$('#atlas-art');const ready=()=>{$('.loading').classList.add('hidden');requestTick();};
if(art.complete)ready();else{art.addEventListener('load',ready,{once:true});art.addEventListener('error',ready,{once:true});}
setTimeout(ready,6000);
const openIndex=chapters.findIndex(c=>c.id===(params.get('open')||pathWork));
if(openIndex>=0)setTimeout(()=>{window.scrollTo({top:tops[openIndex],behavior:'instant'});sail=null;current=openIndex;updateCopy(openIndex,false);const c=chapters[openIndex];if(c.type==='work'||c.type==='contact')setTimeout(()=>openJournal(openIndex,null),250);},80);
const hashIndex=openIndex>=0?-1:chapters.findIndex(c=>'#'+c.id===location.hash);
if(hashIndex>0)setTimeout(()=>{window.scrollTo({top:tops[hashIndex],behavior:'instant'});sail=null;requestTick();},60);

// Keep an open language switch usable within the modal without losing its scroll position.
window.atlas={jump,setLanguage,get state(){return{lang,chapter:current,phase,reduced,drawer:drawerChapter};}};
function positionHint(){
 const hint=$('#scroll-hint');
 hint.style.visibility=copy.offsetTop+copy.offsetHeight+12<hint.offsetTop?'visible':'hidden';
}
new ResizeObserver(positionHint).observe(copy);
window.addEventListener('resize',positionHint);
