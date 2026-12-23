export function sanaap(root, lang, next) {
  const fa = lang === 'fa'
  const t = (en, ir) => fa ? ir : en
  const systemFirst = new URLSearchParams(location.search).get('study') === 'system'
  const claims = {
    heading: t('Property claims · Product design','خسارت اموال | طراحی محصول'),
    title: t('One workflow for four teams','یک گردش کار برای چهار تیم'),
    result: t('I designed a Figma prototype covering 60 flows across 187 screens. Assessors, branch managers, head office and insurers can follow the same claim and see what they need to do next.', 'در فیگما پروتوتایپی با ۶۰ جریان کاری و ۱۸۷ صفحه طراحی کردم. ارزیاب، مدیر شعبه، ستاد و بیمه‌گر همگی یک پرونده را دنبال می‌کنند و هر کدام می‌داند قدم بعدی‌اش چیست.'),
    decision: t('We documented 13 conflicting requirements. One allowed a report to be sent while another inspection was still open. I separated claim status from inspection status and defined a single rule for the prototype. Head office can send the report once all active inspections are complete.', '۱۳ نیازمندی پیدا کردیم که با هم نمی‌خواندند. مثلاً طبق یکی از آن‌ها می‌شد گزارش را وقتی فرستاد که هنوز یک بازدید باز بود. وضعیت پرونده را از وضعیت بازدید جدا کردم و در پروتوتایپ یک قاعده گذاشتم: ستاد فقط وقتی گزارش را می‌فرستد که همهٔ بازدیدهای فعال تمام شده باشند.'),
    detail: t('I defined what each role could see and do. The workflow specification maps six claim states and 26 transitions. AI assistants helped compare documents and connect the prototype screens.', 'مشخص کردم هر نقش چه می‌بیند و چه کاری از دستش برمی‌آید. سند گردش کار ۶ وضعیت پرونده و ۲۶ گذار بین آن‌ها را پوشش می‌دهد. در مقایسهٔ اسناد و وصل کردن صفحه‌های پروتوتایپ از دستیارهای هوش مصنوعی کمک گرفتم.')
  }
  const system = {
    heading: t('Design systems · Figma','دیزاین‌سیستم | فیگما'),
    title: t('96% fewer Button variants','۹۶٪ واریانت کمتر برای Button'),
    result: t('I led a migration in a working copy of the Sanaap library. We consolidated 25 Button sets into one, reducing the variants designers maintain from 6,000 to 240.', 'مهاجرت کتابخانهٔ سناپ را روی یک نسخهٔ کاری هدایت کردم. ۲۵ مجموعهٔ Button را یکی کردیم و حالا طراح‌ها به‌جای ۶٬۰۰۰ واریانت، ۲۴۰ واریانت را نگه‌داری می‌کنند.'),
    decision: t('Each colour role duplicated combinations of size and state. We moved roles into Figma variable modes, starting with Badge. Designers could change a component’s meaning and switch between light and dark themes without replacing the instance.', 'هر نقش رنگی، همهٔ ترکیب‌های اندازه و وضعیت را یک بار دیگر تکرار می‌کرد. نقش‌ها را به مودهای متغیر (variable modes) فیگما بردیم و از Badge شروع کردیم. به این ترتیب طراح می‌توانست معنای کامپوننت یا تم روشن و تیره را عوض کند، بی‌آنکه خود کامپوننت را جایگزین کند.'),
    detail: t('I set the migration rules and approved removals. Claude and Codex handled bulk edits. We checked both themes and verified that no instances in the audited file still depended on a component before removing it.', 'تعیین قواعد مهاجرت و تأیید حذف‌ها با من بود و ویرایش‌های گروهی را Claude و Codex انجام دادند. هر دو تم را بررسی کردیم و پیش از حذف هر کامپوننت مطمئن شدیم در فایل بررسی‌شده هیچ نمونه‌ای به آن وابسته نیست.'),
    table: [['Button','6,000','240'],['Chip','4,950','330'],['Badge','270','15']]
  }
  const number = n => Number(n.replace(',','')).toLocaleString(fa?'fa-IR':'en-US')
  const rows = item => item.table ? `<table><caption>${t('Variants in the working library','تعداد واریانت‌ها در نسخهٔ کاری کتابخانه')}</caption>
    <thead><tr><th>${t('Component','کامپوننت')}</th><th>${t('Before','قبل')}</th><th>${t('After','بعد')}</th></tr></thead>
    <tbody>${item.table.map(([name,a,b])=>`<tr><th scope="row" lang="en">${name}</th><td>${number(a)}</td><td>${number(b)}</td></tr>`).join('')}</tbody></table>` : ''
  const stories = systemFirst ? [system, claims] : [claims, system]
  root.innerHTML=`<div class="journal-inner outcomes" lang="${lang}" dir="${fa?'rtl':'ltr'}">
    <div class="journal-kicker"><span>${t('Product Designer','طراح محصول')}</span><span>${t('2026 — Present','از شهریور ۱۴۰۵ تا امروز')}</span></div>
    <h2 id="journal-title">${t('Sanaap','سناپ')}</h2>
    <p class="summary">${t('I designed how four roles work together on a property claim and led the redesign of Sanaap’s Figma component library.', 'طراحی کردم که چهار نقش چطور روی یک پروندهٔ خسارت اموال با هم کار کنند. بازطراحی کتابخانهٔ کامپوننت‌های سناپ در فیگما را هم هدایت کردم.')}</p>
    <div class="metric-row">
      <div class="metric"><strong>${t('60','۶۰')}</strong><span>${t('Workflows prototyped','جریان کاری در پروتوتایپ')}</span></div>
      <div class="metric"><strong>${t('96%','۹۶٪')}</strong><span>${t('Fewer Button variants in Figma','واریانت کمتر برای Button در فیگما')}</span></div>
    </div>
    ${stories.map(item=>`<section class="result"><div class="discipline">${item.heading}</div><h3>${item.title}</h3><p>${item.result}</p>${rows(item)}
      <details><summary>${t('My decisions and contribution','تصمیم‌ها و سهم من')}</summary><p>${item.decision}</p><p>${item.detail}</p></details></section>`).join('')}
    <div class="journal-footer"><span>MAHDI RABEIE / 06</span><button class="journal-next">${t('Continue the journey','ادامهٔ سفر')}</button></div>
  </div>`
  root.querySelector('.journal-next').onclick=next
}
