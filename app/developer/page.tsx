import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Braces, Webhook, BookOpen, Smartphone } from "lucide-react";
import { resolveLang } from "@/lib/server-lang";
import { localized } from "@/lib/i18n";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

const META = {
  en: { title: "Developers: Vansales API, REST API and Webhooks", description: "Connect Vansales to your ERP, accounting or BI system with the Vansales Open API: a REST API, webhooks and deep links, with API documentation for customers and partners." },
  th: { title: "นักพัฒนา: Vansales API, REST API และ Webhook", description: "เชื่อมต่อ Vansales กับ ERP โปรแกรมบัญชี หรือ BI ด้วย Open API ของ Vansales ทั้ง REST API, Webhook และ Deep link พร้อมเอกสาร API สำหรับลูกค้าและพันธมิตร" },
};

export async function generateMetadata(): Promise<Metadata> {
  const m = META[await resolveLang()];
  return {
    title: m.title,
    description: m.description,
  };
}

const DEEPLINK_TEST = "/developer/deeplink-test";
const API_DOCS = "https://app.vansales.ai/api-docs";

type Tool = { icon: "rest" | "webhook" | "docs" | "deeplink"; h: string; p: string; cta: string; href: string; external?: boolean; note?: string };

const STR = {
  en: {
    eyebrow: "Developers",
    title: "Connect your systems to Vansales",
    chips: ["Open API", "REST API", "Webhook", "Deep link"],
    intro:
      "Connect Vansales to the systems your business already runs, such as ERP, accounting software, BI dashboards or your own apps. Vansales provides an Open API with a REST API, webhooks and deep links, so data moves between systems without typing it in twice.",
    tools: [
      { icon: "rest", h: "REST API", p: "Let your system read and send data in Vansales over standard HTTPS requests with JSON, for example to sync products, prices, customers and orders.", cta: "Read the API docs", href: API_DOCS, external: true },
      { icon: "webhook", h: "Webhooks", p: "Vansales notifies a URL on your system when something happens, so your system reacts right away instead of polling for changes.", cta: "Read the API docs", href: API_DOCS, external: true },
      { icon: "docs", h: "API documentation", p: "Endpoints, request and response fields and examples for every API, in one place.", cta: "Open API docs", href: API_DOCS, external: true, note: "Sign in to Vansales to view the docs." },
      { icon: "deeplink", h: "Deep link", p: "Open the Vansales app on a chosen page, such as a customer's page, from a partner app. Build a test link and scan it with a phone.", cta: "Open the test page", href: DEEPLINK_TEST },
    ] as Tool[],
    useTitle: "What you can connect",
    useIntro: "A few common ways customers and partners use the Vansales API.",
    uses: [
      { h: "ERP and accounting", p: "Send orders and receipts from the field to your ERP or accounting software, so the back office no longer re-keys them." },
      { h: "Master data", p: "Keep products, prices, promotions and customers in your main system and sync them to Vansales automatically." },
      { h: "Reports and BI", p: "Pull sales, visits and stock data into your own BI or data warehouse and combine it with other sources." },
      { h: "Instant notifications", p: "Use webhooks to tell other systems or your team the moment something important happens in Vansales." },
    ],
    stepsTitle: "Getting started",
    steps: [
      { h: "Get API access", p: "Your company's administrator issues API access in the Vansales back office." },
      { h: "Read the docs", p: "Sign in and open the API docs to see the endpoints, fields and examples." },
      { h: "Build and test", p: "Connect your system, test it, and contact our team if you need help." },
    ],
    faqTitle: "Frequently asked questions",
    faq: [
      { q: "Does Vansales have an API?", a: "Yes. Vansales provides an Open API with a REST API for working with data and webhooks for event notifications. The documentation is at app.vansales.ai/api-docs; sign in to view it." },
      { q: "What is the difference between a REST API and a webhook?", a: "With a REST API, your system sends a request to Vansales when it needs data or wants to send data. With a webhook, Vansales sends a notification to your system when an event happens. Many integrations use both." },
      { q: "Who can get API access?", a: "API access is issued by each company's administrator in the Vansales back office. Partners who build integrations for a Vansales customer get access through that customer." },
      { q: "Why do I need to sign in to see the API docs?", a: "The API docs are for Vansales customers and their partners. If you don't have an account yet, contact our team." },
      { q: "How is a deep link different from the API?", a: "The API connects systems to each other. A deep link opens the Vansales app on a salesperson's phone at a chosen page, for example from a partner app." },
    ],
    ctaTitle: "Planning an integration?",
    ctaP: "Tell us which system you want to connect and our team will help you plan it.",
    cta: "Contact us",
  },
  th: {
    eyebrow: "นักพัฒนา",
    title: "เชื่อมต่อระบบของท่านกับ Vansales",
    chips: ["Open API", "REST API", "Webhook", "Deep link"],
    intro:
      "เชื่อมต่อ Vansales กับระบบที่ธุรกิจของท่านใช้อยู่แล้ว เช่น ERP โปรแกรมบัญชี BI dashboard หรือแอปของท่านเอง Vansales มี Open API ทั้ง REST API, Webhook และ Deep link เพื่อให้ข้อมูลไหลระหว่างระบบได้โดยไม่ต้องคีย์ซ้ำ",
    tools: [
      { icon: "rest", h: "REST API", p: "ให้ระบบของท่านอ่านและส่งข้อมูลใน Vansales ผ่านคำขอ HTTPS และ JSON ตามมาตรฐาน เช่น ซิงก์ข้อมูลสินค้า ราคา ลูกค้า และออเดอร์", cta: "อ่านเอกสาร API", href: API_DOCS, external: true },
      { icon: "webhook", h: "Webhook", p: "Vansales แจ้งไปยัง URL ของระบบท่านเมื่อมีเหตุการณ์เกิดขึ้น ระบบของท่านจึงทำงานต่อได้ทันที โดยไม่ต้องคอยดึงข้อมูลเป็นระยะ", cta: "อ่านเอกสาร API", href: API_DOCS, external: true },
      { icon: "docs", h: "เอกสาร API", p: "รวม endpoint ฟิลด์ของคำขอและผลลัพธ์ พร้อมตัวอย่างของทุก API ไว้ในที่เดียว", cta: "เปิดเอกสาร API", href: API_DOCS, external: true, note: "ต้องเข้าสู่ระบบ Vansales ก่อนจึงจะดูเอกสารได้" },
      { icon: "deeplink", h: "Deep link", p: "เปิดแอป Vansales ที่หน้าที่กำหนด เช่น หน้าข้อมูลลูกค้า จากแอปพันธมิตร สร้างลิงก์ทดสอบและสแกนด้วยโทรศัพท์ได้", cta: "เปิดหน้าทดสอบ", href: DEEPLINK_TEST },
    ] as Tool[],
    useTitle: "เชื่อมต่ออะไรได้บ้าง",
    useIntro: "ตัวอย่างการใช้งาน Vansales API ที่ลูกค้าและพันธมิตรใช้กันบ่อย",
    uses: [
      { h: "ERP และโปรแกรมบัญชี", p: "ส่งออเดอร์และใบเสร็จจากหน้างานเข้า ERP หรือโปรแกรมบัญชี ฝ่ายหลังบ้านไม่ต้องคีย์ข้อมูลซ้ำ" },
      { h: "ข้อมูลหลัก", p: "ดูแลข้อมูลสินค้า ราคา โปรโมชัน และลูกค้าในระบบหลักที่เดียว แล้วซิงก์เข้า Vansales อัตโนมัติ" },
      { h: "รายงานและ BI", p: "ดึงข้อมูลยอดขาย การเข้าเยี่ยม และสต๊อก ไปยัง BI หรือ data warehouse ของท่าน เพื่อวิเคราะห์ร่วมกับข้อมูลอื่น" },
      { h: "แจ้งเตือนทันที", p: "ใช้ Webhook แจ้งระบบอื่นหรือทีมงานทันทีเมื่อมีเหตุการณ์สำคัญใน Vansales" },
    ],
    stepsTitle: "เริ่มต้นใช้งาน",
    steps: [
      { h: "ขอสิทธิ์ใช้งาน API", p: "ผู้ดูแลระบบของบริษัทออกสิทธิ์การใช้งาน API ใน Vansales back office" },
      { h: "อ่านเอกสาร", p: "เข้าสู่ระบบแล้วเปิดเอกสาร API เพื่อดู endpoint ฟิลด์ และตัวอย่าง" },
      { h: "พัฒนาและทดสอบ", p: "เชื่อมต่อระบบของท่านและทดสอบ หากต้องการความช่วยเหลือ โปรดติดต่อทีมงาน" },
    ],
    faqTitle: "คำถามที่พบบ่อย",
    faq: [
      { q: "Vansales มี API ไหม?", a: "มี Vansales มี Open API ทั้ง REST API สำหรับทำงานกับข้อมูล และ Webhook สำหรับแจ้งเหตุการณ์ เอกสารอยู่ที่ app.vansales.ai/api-docs โดยต้องเข้าสู่ระบบก่อน" },
      { q: "REST API กับ Webhook ต่างกันอย่างไร?", a: "REST API คือระบบของท่านส่งคำขอไปที่ Vansales เมื่อต้องการดึงหรือส่งข้อมูล ส่วน Webhook คือ Vansales ส่งการแจ้งเตือนไปที่ระบบของท่านเมื่อมีเหตุการณ์เกิดขึ้น การเชื่อมต่อส่วนใหญ่ใช้ทั้งสองแบบร่วมกัน" },
      { q: "ใครขอสิทธิ์ใช้งาน API ได้?", a: "ผู้ดูแลระบบของแต่ละบริษัทเป็นผู้ออกสิทธิ์การใช้งาน API ใน Vansales back office พันธมิตรที่พัฒนาการเชื่อมต่อให้ลูกค้า Vansales จะได้รับสิทธิ์ผ่านลูกค้ารายนั้น" },
      { q: "ทำไมต้องเข้าสู่ระบบจึงจะดูเอกสาร API ได้?", a: "เอกสาร API จัดทำสำหรับลูกค้า Vansales และพันธมิตรของลูกค้า หากยังไม่มีบัญชี โปรดติดต่อทีมงาน" },
      { q: "Deep link ต่างจาก API อย่างไร?", a: "API ใช้เชื่อมต่อระบบกับระบบ ส่วน Deep link ใช้เปิดแอป Vansales บนโทรศัพท์ของพนักงานขายที่หน้าที่กำหนด เช่น เปิดจากแอปพันธมิตร" },
    ],
    ctaTitle: "กำลังวางแผนเชื่อมต่อระบบ?",
    ctaP: "บอกเราว่าต้องการเชื่อมต่อกับระบบใด ทีมงานยินดีช่วยวางแผนให้",
    cta: "ติดต่อเรา",
  },
} as const;

const ICONS = { rest: Braces, webhook: Webhook, docs: BookOpen, deeplink: Smartphone };

export default async function DeveloperPage() {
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

      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20">
        <span className="inline-block rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground">{t.eyebrow}</span>
        <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">{t.title}</h1>
        <div className="mt-4 flex flex-wrap gap-2">
          {t.chips.map((c) => (
            <span key={c} className="rounded-md border border-border bg-card px-2.5 py-1 font-mono text-xs text-muted-foreground">{c}</span>
          ))}
        </div>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted-foreground">{t.intro}</p>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {t.tools.map((c) => {
            const Icon = ICONS[c.icon];
            const btn = "mt-4 inline-flex w-fit items-center gap-1.5 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90";
            return (
              <div key={c.h} className="flex flex-col rounded-xl border border-border bg-card p-5 text-card-foreground">
                <Icon className="h-6 w-6 text-primary" aria-hidden />
                <h2 className="mt-3 text-lg font-semibold">{c.h}</h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{c.p}</p>
                {c.note && <p className="mt-2 text-xs text-muted-foreground">{c.note}</p>}
                {c.external ? (
                  <a href={c.href} target="_blank" rel="noopener" className={btn}>
                    {c.cta} <ArrowUpRight className="h-4 w-4" aria-hidden />
                  </a>
                ) : (
                  <Link href={localized(c.href, lang)} className={btn}>{c.cta}</Link>
                )}
              </div>
            );
          })}
        </div>

        <h2 className="mt-20 text-2xl font-bold tracking-tight">{t.useTitle}</h2>
        <p className="mt-2 text-muted-foreground">{t.useIntro}</p>
        <div className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2">
          {t.uses.map((u) => (
            <div key={u.h} className="border-l-2 border-primary pl-4">
              <h3 className="font-semibold">{u.h}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{u.p}</p>
            </div>
          ))}
        </div>

        <h2 className="mt-20 text-2xl font-bold tracking-tight">{t.stepsTitle}</h2>
        <ol className="mt-6 grid gap-4 sm:grid-cols-3">
          {t.steps.map((s, i) => (
            <li key={s.h} className="rounded-xl border border-border bg-card p-5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">{i + 1}</span>
              <h3 className="mt-3 font-semibold">{s.h}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{s.p}</p>
            </li>
          ))}
        </ol>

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

        <div className="mt-20 rounded-2xl bg-muted px-6 py-10 text-center">
          <h2 className="text-2xl font-bold tracking-tight">{t.ctaTitle}</h2>
          <p className="mt-2 text-muted-foreground">{t.ctaP}</p>
          <Link href={localized("/#contact", lang)} className="mt-6 inline-flex items-center rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90">
            {t.cta}
          </Link>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }} />
      <SiteFooter lang={lang} />
    </div>
  );
}
