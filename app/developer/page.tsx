import type { Metadata } from "next";
import Link from "next/link";
import { resolveLang } from "@/lib/server-lang";
import { localized } from "@/lib/i18n";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "Developers",
  description: "Tools for partners who connect their systems and apps to Vansales.",
  robots: { index: false, follow: false },
};

const DEEPLINK_TEST = "/developer/deeplink-test";

const STR = {
  en: {
    eyebrow: "Developers",
    title: "Connect to Vansales",
    intro: "Tools for partners who connect their systems and apps to Vansales. API access is issued by each company's administrator in the Vansales back office.",
    tools: [
      {
        h: "Deep link test",
        p: "Build a vansales:// link that opens the Vansales app on a chosen page, such as a customer's page, and scan it with a phone to try it.",
        cta: "Open the test page",
        href: DEEPLINK_TEST,
      },
    ],
  },
  th: {
    eyebrow: "นักพัฒนา",
    title: "เชื่อมต่อกับ Vansales",
    intro: "เครื่องมือสำหรับพันธมิตรที่เชื่อมต่อระบบหรือแอปของตนกับ Vansales สิทธิ์การใช้งาน API ออกโดยผู้ดูแลระบบของแต่ละบริษัทใน Vansales back office",
    tools: [
      {
        h: "ทดสอบ Deep link",
        p: "สร้างลิงก์ vansales:// เพื่อเปิดแอป Vansales ที่หน้าที่กำหนด เช่น หน้าข้อมูลลูกค้า และสแกนด้วยโทรศัพท์เพื่อทดลองใช้งาน",
        cta: "เปิดหน้าทดสอบ",
        href: DEEPLINK_TEST,
      },
    ],
  },
} as const;

export default async function DeveloperPage() {
  const lang = await resolveLang();
  const t = STR[lang];

  return (
    <div className="bg-background text-foreground antialiased">
      <SiteHeader lang={lang} />

      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20">
        <span className="inline-block rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground">{t.eyebrow}</span>
        <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">{t.title}</h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{t.intro}</p>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {t.tools.map((c) => (
            <div key={c.h} className="flex flex-col rounded-xl border border-border bg-card p-5 text-card-foreground">
              <h2 className="text-lg font-semibold">{c.h}</h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{c.p}</p>
              <Link
                href={localized(c.href, lang)}
                className="mt-4 inline-flex w-fit items-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
              >
                {c.cta}
              </Link>
            </div>
          ))}
        </div>
      </section>

      <SiteFooter lang={lang} />
    </div>
  );
}
