import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BarChart3, Route, Wallet, Building2, Eye, Lock, Send, Power, KeyRound, Sparkles, ArrowRight } from "lucide-react";
import { resolveLang } from "@/lib/server-lang";
import { localized } from "@/lib/i18n";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

// PREVIEW ONLY (helpdesk #1978): landing page for the Vansales plugin for Claude.
// Kept out of the sitemap and nav, and noindex, until the plugin is live in the Claude Directory.

const META = {
  en: { title: "Vansales for Claude: ask about your sales in Claude", description: "The Vansales plugin for Claude. Ask about sales, quiet shops, outstanding payments and daily summaries in plain language, and get answers from your real Vansales data. Read-only, with per-user permissions." },
  th: { title: "Vansales for Claude: ถามข้อมูลการขายใน Claude", description: "ปลั๊กอิน Vansales สำหรับ Claude ถามยอดขาย ร้านที่เงียบไป ยอดค้างชำระ และสรุปประจำวันเป็นภาษาทั่วไป แล้วได้คำตอบจากข้อมูลจริงใน Vansales อ่านอย่างเดียว เห็นข้อมูลตามสิทธิ์ของแต่ละคน" },
};

export async function generateMetadata(): Promise<Metadata> {
  const m = META[await resolveLang()];
  return { title: m.title, description: m.description, robots: { index: false, follow: false } };
}

const ARTICLE = "/resources/vansales-for-claude";

const ROLE_ICONS = { manager: BarChart3, rep: Route, finance: Wallet, owner: Building2 };
const TRUST_ICONS = { eye: Eye, lock: Lock, send: Send, power: Power, key: KeyRound };

type Role = { icon: keyof typeof ROLE_ICONS; h: string; lead: string; items: string[] };
type Trust = { icon: keyof typeof TRUST_ICONS; h: string; p: string };

const STR = {
  en: {
    eyebrow: "Plugin for Claude",
    title: "Vansales for Claude",
    sub: "Ask Claude about your sales in plain language and get answers from your real Vansales data. No reports to open, no filters to set.",
    install: "Coming soon to the Claude Directory",
    guide: "Read the full guide",
    platforms: "Works in Claude on the web, desktop and mobile.",
    chatImg: "/marketing/vansales-for-claude-chat-en.jpg",
    chatAlt: "Example: asking for yesterday's sales by sales rep. The AI assistant answers with a bar chart of sales for four reps, plus the total and the change from the previous day",
    whyTitle: "Your sales data, one question away",
    whyP: "The answers are already in Vansales. Getting them usually means several reports and some spreadsheet work. With the plugin, you ask Claude the way you'd ask a colleague, and Claude reads the data from Vansales to answer, within your own permissions.",
    rolesTitle: "Built for the whole sales team",
    roles: [
      { icon: "manager", h: "Sales managers", lead: "See the whole team at a glance.", items: ["Today's sales against yesterday, by rep or route", "Top-selling products this week", "A morning summary before the team meeting"] },
      { icon: "rep", h: "Sales reps", lead: "Check before walking into a shop.", items: ["How much this shop owes", "Shops on my route that haven't ordered in two weeks", "My sales so far this month"] },
      { icon: "finance", h: "Finance and collections", lead: "Know who to chase first.", items: ["Shops over their credit limit", "Overdue invoices, sorted by amount", "Payments collected yesterday"] },
      { icon: "owner", h: "Owners and executives", lead: "The big picture without waiting for a report.", items: ["This month's sales by branch", "Shops whose sales dropped more than 30%", "Yesterday's sales, orders, visits and collections"] },
    ] as Role[],
    askTitle: "Try asking",
    asks: ["Yesterday's sales by sales rep", "Which shops haven't ordered in more than 14 days?", "Overdue invoices, sorted by amount", "Summarise yesterday's sales, orders, visits and collections"],
    trustTitle: "Your company stays in control",
    trust: [
      { icon: "eye", h: "Same permissions as Vansales", p: "Everyone sees only what their role and scope allow, just as in the system. A sales rep sees only their own data." },
      { icon: "lock", h: "Read-only", p: "No payments, transfers, cancellations, deletions or approvals through Claude." },
      { icon: "send", h: "Only what's needed", p: "Only the data needed for each answer is sent. Never passwords, card or bank details." },
      { icon: "power", h: "Your admin decides", p: "Your administrator chooses which roles can use it and can switch it off at any time." },
      { icon: "key", h: "Signed in and checked", p: "Users sign in with their own Vansales account. Connections are encrypted and permissions are checked on every request." },
    ] as Trust[],
    privacyLink: "Read the privacy policy for AI assistant integrations",
    setupTitle: "Get started in 2 steps",
    setupAdmin: "Step 1 · Your administrator",
    setupAdminP: "In Vansales, go to Settings › Add-ons › Vansales for Claude, accept the terms and select Enable. Then give the \"Connect Claude\" permission to the roles that need it.",
    setupUser: "Step 2 · Each user",
    setupUserSteps: ["In Claude, open Plugins and search for \"Vansales\"", "Install the Vansales plugin", "Sign in with your Vansales account and choose your company", "Allow Claude to read your data, then start asking"],
    setupNote: "Available on Vansales plans that include Vansales for Claude. Each user needs their own Claude account.",
    faqTitle: "Frequently asked questions",
    faq: [
      { q: "What is Vansales for Claude?", a: "A plugin for Claude, the AI assistant made by Anthropic. Once installed, Claude can read your company's Vansales data to answer questions about sales, shops, outstanding payments and daily results." },
      { q: "Can Claude change data in Vansales?", a: "No. In this first phase the plugin is read-only. Claude cannot create, edit, delete or approve anything in Vansales." },
      { q: "Will a sales rep see the whole company's numbers?", a: "No. Everyone sees the same data they can see in Vansales, based on their role and scope. A sales rep sees only their own data." },
      { q: "How far back can I ask?", a: "Each question can cover up to 13 months and list up to 200 items. Larger results are shown as a summary." },
      { q: "Do sales orders count as sales?", a: "No. Sales are counted from confirmed tax invoices and cash bills. Sales orders are not counted as sales yet." },
      { q: "How do we turn it off?", a: "Your administrator can switch the service off at any time in Vansales. From that moment, no one in the company can use it." },
    ],
    ctaTitle: "Want Vansales for Claude for your team?",
    ctaP: "Tell us about your team and we'll help you get set up.",
    cta: "Contact us",
  },
  th: {
    eyebrow: "ปลั๊กอินสำหรับ Claude",
    title: "Vansales for Claude",
    sub: "ถามข้อมูลการขายกับ Claude เป็นภาษาทั่วไป แล้วได้คำตอบจากข้อมูลจริงใน Vansales ไม่ต้องเปิดรายงาน ไม่ต้องตั้งตัวกรอง",
    install: "เร็ว ๆ นี้ใน Claude Directory",
    guide: "อ่านคู่มือฉบับเต็ม",
    platforms: "ใช้ได้ใน Claude ทั้งบนเว็บ เดสก์ท็อป และมือถือ",
    chatImg: "/marketing/vansales-for-claude-chat-th.jpg",
    chatAlt: "ตัวอย่างการถามยอดขายเมื่อวานแยกตามพนักงานขาย ผู้ช่วย AI ตอบเป็นกราฟแท่งยอดขายของพนักงานขาย 4 คน พร้อมยอดรวมและการเปรียบเทียบกับวันก่อน",
    whyTitle: "ข้อมูลการขาย ห่างแค่หนึ่งคำถาม",
    whyP: "คำตอบมีอยู่ใน Vansales แล้ว แต่ปกติต้องเปิดหลายรายงานและนำตัวเลขมาเทียบกันเอง เมื่อใช้ปลั๊กอินนี้ ท่านถาม Claude ได้เหมือนถามเพื่อนร่วมงาน แล้ว Claude จะอ่านข้อมูลจาก Vansales มาตอบ ภายในขอบเขตสิทธิ์ของท่าน",
    rolesTitle: "ใช้ได้ทั้งทีมขาย",
    roles: [
      { icon: "manager", h: "ผู้จัดการฝ่ายขาย", lead: "เห็นภาพรวมทั้งทีมในคำถามเดียว", items: ["ยอดขายวันนี้เทียบกับเมื่อวาน แยกตามพนักงานหรือสายวิ่ง", "สินค้าขายดีของสัปดาห์นี้", "สรุปตอนเช้าก่อนประชุมทีม"] },
      { icon: "rep", h: "พนักงานขาย", lead: "เช็กข้อมูลก่อนเข้าร้าน", items: ["ร้านนี้ค้างชำระเท่าไร", "ร้านในสายของตัวเองที่ไม่ได้สั่งมาสองสัปดาห์", "ยอดขายของตัวเองเดือนนี้"] },
      { icon: "finance", h: "ฝ่ายการเงินและติดตามหนี้", lead: "รู้ว่าควรตามร้านไหนก่อน", items: ["ร้านที่เกินวงเงินเครดิต", "ใบกำกับภาษีที่เกินกำหนดชำระ เรียงตามยอด", "ยอดรับชำระของเมื่อวาน"] },
      { icon: "owner", h: "เจ้าของกิจการและผู้บริหาร", lead: "เห็นภาพใหญ่โดยไม่ต้องรอรายงาน", items: ["ยอดขายเดือนนี้แยกตามสาขา", "ร้านที่ยอดลดลงเกิน 30%", "ยอดขาย คำสั่งซื้อ การเยี่ยมร้าน และการรับชำระของเมื่อวาน"] },
    ] as Role[],
    askTitle: "ลองถามแบบนี้",
    asks: ["ยอดขายเมื่อวานแยกตามพนักงานขาย", "ร้านไหนไม่สั่งซื้อเกิน 14 วัน", "ใบกำกับภาษีที่เกินกำหนดชำระ เรียงตามยอด", "สรุปยอดขาย คำสั่งซื้อ การเยี่ยมร้าน และการรับชำระของเมื่อวาน"],
    trustTitle: "ข้อมูลยังอยู่ในการควบคุมของบริษัท",
    trust: [
      { icon: "eye", h: "สิทธิ์เดียวกับใน Vansales", p: "แต่ละคนเห็นข้อมูลตามบทบาทและขอบเขตของตนเอง เหมือนในระบบ พนักงานขายเห็นเฉพาะข้อมูลของตนเอง" },
      { icon: "lock", h: "อ่านอย่างเดียว", p: "ไม่มีการรับชำระ โอนเงิน ยกเลิก ลบ หรืออนุมัติเอกสารผ่าน Claude" },
      { icon: "send", h: "ส่งเท่าที่จำเป็น", p: "ส่งเฉพาะข้อมูลที่ใช้ตอบแต่ละคำถาม ไม่ส่งรหัสผ่าน ข้อมูลบัตร หรือข้อมูลบัญชีธนาคาร" },
      { icon: "power", h: "ผู้ดูแลระบบเป็นผู้กำหนด", p: "ผู้ดูแลระบบของบริษัทเลือกได้ว่าบทบาทใดใช้งานได้ และปิดบริการได้ทุกเมื่อ" },
      { icon: "key", h: "เข้าสู่ระบบและตรวจสิทธิ์ทุกครั้ง", p: "ผู้ใช้เข้าสู่ระบบด้วยบัญชี Vansales ของตนเอง การเชื่อมต่อเข้ารหัส และตรวจสิทธิ์ทุกครั้งที่ดึงข้อมูล" },
    ] as Trust[],
    privacyLink: "อ่านนโยบายความเป็นส่วนตัวสำหรับการเชื่อมต่อกับผู้ช่วย AI",
    setupTitle: "เริ่มใช้งานใน 2 ขั้น",
    setupAdmin: "ขั้นที่ 1 · ผู้ดูแลระบบของบริษัท",
    setupAdminP: "ใน Vansales ไปที่ ตั้งค่า › Add-ons › Vansales for Claude ยอมรับข้อตกลง แล้วเลือกเปิดใช้งาน จากนั้นเพิ่มสิทธิ์ \"เชื่อมต่อ Claude\" ให้บทบาทที่ต้องการ",
    setupUser: "ขั้นที่ 2 · ผู้ใช้แต่ละคน",
    setupUserSteps: ["ใน Claude เปิดเมนู Plugins แล้วค้นหา \"Vansales\"", "ติดตั้งปลั๊กอิน Vansales", "เข้าสู่ระบบด้วยบัญชี Vansales และเลือกบริษัท", "อนุญาตให้ Claude อ่านข้อมูล แล้วเริ่มถามได้เลย"],
    setupNote: "ใช้ได้กับแพ็กเกจ Vansales ที่รวมบริการ Vansales for Claude ผู้ใช้แต่ละคนต้องมีบัญชี Claude ของตนเอง",
    faqTitle: "คำถามที่พบบ่อย",
    faq: [
      { q: "Vansales for Claude คืออะไร", a: "ปลั๊กอินสำหรับ Claude ผู้ช่วย AI ของ Anthropic เมื่อติดตั้งแล้ว Claude จะอ่านข้อมูล Vansales ของบริษัทท่านเพื่อตอบคำถามเรื่องยอดขาย ร้านค้า ยอดค้างชำระ และผลงานประจำวันได้" },
      { q: "Claude แก้ไขข้อมูลใน Vansales ได้หรือไม่", a: "ไม่ได้ ระยะแรกปลั๊กอินนี้อ่านข้อมูลได้อย่างเดียว Claude สร้าง แก้ไข ลบ หรืออนุมัติสิ่งใดใน Vansales ไม่ได้" },
      { q: "พนักงานขายจะเห็นตัวเลขของทั้งบริษัทหรือไม่", a: "ไม่เห็น แต่ละคนเห็นข้อมูลเท่ากับที่เห็นใน Vansales ตามบทบาทและขอบเขตของตนเอง พนักงานขายเห็นเฉพาะข้อมูลของตนเอง" },
      { q: "ถามข้อมูลย้อนหลังได้นานแค่ไหน", a: "แต่ละคำถามย้อนหลังได้ไม่เกิน 13 เดือน และแสดงได้ไม่เกิน 200 รายการ หากมากกว่านั้นจะแสดงเป็นยอดสรุป" },
      { q: "ใบสั่งขายนับเป็นยอดขายหรือไม่", a: "ไม่นับ ยอดขายนับจากใบกำกับภาษีและบิลเงินสดที่ยืนยันแล้วเท่านั้น" },
      { q: "ปิดการใช้งานอย่างไร", a: "ผู้ดูแลระบบของบริษัทปิดบริการได้ทุกเมื่อใน Vansales เมื่อปิดแล้วทุกคนในบริษัทจะใช้งานต่อไม่ได้ทันที" },
    ],
    ctaTitle: "สนใจใช้ Vansales for Claude กับทีมของท่าน",
    ctaP: "บอกเราเกี่ยวกับทีมของท่าน แล้วทีมงานจะช่วยตั้งค่าให้พร้อมใช้งาน",
    cta: "ติดต่อเรา",
  },
};

export default async function ClaudePluginPage() {
  const lang = await resolveLang();
  const t = STR[lang];
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: lang,
    mainEntity: t.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <div className="bg-background text-foreground antialiased">
      <SiteHeader lang={lang} />

      {/* Hero */}
      <section className="bg-gradient-to-br from-[#0f4f99] via-primary to-[#3f86da] text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1fr_1.15fr]">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-medium">
              <Sparkles className="h-3.5 w-3.5" aria-hidden /> {t.eyebrow}
            </span>
            <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">{t.title}</h1>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/85">{t.sub}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <span aria-disabled className="inline-flex cursor-default items-center gap-2 rounded-md bg-white px-5 py-2.5 text-sm font-semibold text-primary">
                <Sparkles className="h-4 w-4" aria-hidden /> {t.install}
              </span>
              <Link href={localized(ARTICLE, lang)} className="inline-flex items-center gap-1.5 rounded-md border border-white/40 px-5 py-2.5 text-sm font-medium hover:bg-white/10">
                {t.guide} <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
            <p className="mt-4 text-sm text-white/70">{t.platforms}</p>
          </div>
          <div className="relative aspect-[1600/1060] w-full overflow-hidden rounded-2xl shadow-2xl ring-1 ring-white/20">
            <Image src={t.chatImg} alt={t.chatAlt} fill priority sizes="(max-width: 1024px) 100vw, 640px" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Why */}
        <div className="mx-auto max-w-3xl py-16 text-center sm:py-20">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{t.whyTitle}</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{t.whyP}</p>
        </div>

        {/* Roles */}
        <h2 className="text-2xl font-bold tracking-tight">{t.rolesTitle}</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.roles.map((r) => {
            const Icon = ROLE_ICONS[r.icon];
            return (
              <div key={r.h} className="flex flex-col rounded-xl border border-border bg-card p-5 text-card-foreground">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <h3 className="mt-4 font-semibold">{r.h}</h3>
                <p className="mt-1 text-sm font-medium text-primary">{r.lead}</p>
                <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted-foreground">
                  {r.items.map((i) => (
                    <li key={i} className="flex gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/60" aria-hidden />
                      {i}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Example prompts */}
        <h2 className="mt-20 text-2xl font-bold tracking-tight">{t.askTitle}</h2>
        <div className="mt-6 flex flex-wrap gap-3">
          {t.asks.map((a) => (
            <span key={a} className="rounded-2xl rounded-br-sm bg-primary px-4 py-2.5 text-sm text-primary-foreground shadow-sm">{a}</span>
          ))}
        </div>

        {/* Trust */}
        <h2 className="mt-20 text-2xl font-bold tracking-tight">{t.trustTitle}</h2>
        <div className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          {t.trust.map((c) => {
            const Icon = TRUST_ICONS[c.icon];
            return (
              <div key={c.h} className="flex gap-3">
                <Icon className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
                <div>
                  <h3 className="font-semibold">{c.h}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{c.p}</p>
                </div>
              </div>
            );
          })}
        </div>
        <Link href={localized("/privacy/ai-assistants", lang)} className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-primary underline underline-offset-2">
          {t.privacyLink} <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>

        {/* Setup */}
        <h2 className="mt-20 text-2xl font-bold tracking-tight">{t.setupTitle}</h2>
        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <div className="rounded-xl border border-border bg-card p-6">
            <h3 className="font-semibold">{t.setupAdmin}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t.setupAdminP}</p>
          </div>
          <div className="rounded-xl border border-border bg-card p-6">
            <h3 className="font-semibold">{t.setupUser}</h3>
            <ol className="mt-3 space-y-3">
              {t.setupUserSteps.map((s, i) => (
                <li key={s} className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground">
                  <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">{i + 1}</span>
                  {s}
                </li>
              ))}
            </ol>
          </div>
        </div>
        <p className="mt-3 text-sm text-muted-foreground">{t.setupNote}</p>

        {/* FAQ */}
        <h2 className="mt-20 text-2xl font-bold tracking-tight">{t.faqTitle}</h2>
        <div className="mt-6 divide-y divide-border rounded-xl border border-border">
          {t.faq.map((f) => (
            <details key={f.q} className="group px-5 py-4">
              <summary className="cursor-pointer list-none font-medium marker:hidden">
                <span className="flex items-center justify-between gap-4">
                  {f.q}
                  <span className="text-muted-foreground transition group-open:rotate-45" aria-hidden>+</span>
                </span>
              </summary>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>

        {/* CTA */}
        <div className="my-20 rounded-2xl bg-muted px-6 py-10 text-center">
          <h2 className="text-2xl font-bold tracking-tight">{t.ctaTitle}</h2>
          <p className="mt-2 text-muted-foreground">{t.ctaP}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href={localized("/#contact", lang)} className="inline-flex items-center rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90">
              {t.cta}
            </Link>
            <Link href={localized(ARTICLE, lang)} className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-5 py-2.5 text-sm font-medium hover:bg-accent">
              {t.guide} <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }} />
      <SiteFooter lang={lang} />
    </div>
  );
}
