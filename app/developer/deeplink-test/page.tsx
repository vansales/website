import type { Metadata } from "next";
import Link from "next/link";
import { resolveLang } from "@/lib/server-lang";
import { localized } from "@/lib/i18n";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { DeeplinkTester } from "@/components/deeplink-tester";
import { DeeplinkGuide } from "@/components/deeplink-guide";

export const metadata: Metadata = {
  title: "Deep link test",
  description: "Build a vansales:// link with a partner app name and key that opens the Vansales app on a chosen page.",
  robots: { index: false, follow: false },
};

const STR = {
  en: {
    back: "Developers",
    title: "Deep link test",
    intro: "Build a vansales:// link the way a partner app does: with the app name and key the Vansales administrator registered for the customer company. The Vansales app opens the page only when they match; the salesperson still signs in themselves. The link is built in this browser and nothing is sent.",
  },
  th: {
    back: "นักพัฒนา",
    title: "ทดสอบ Deep link",
    intro: "สร้างลิงก์ vansales:// แบบเดียวกับแอปพันธมิตร โดยใช้ชื่อแอปและคีย์ที่ผู้ดูแล Vansales ลงทะเบียนให้บริษัทลูกค้า แอป Vansales จะเปิดหน้าก็ต่อเมื่อชื่อแอปและคีย์ถูกต้อง และพนักงานขายยังต้องเข้าสู่ระบบเอง ลิงก์สร้างในเบราว์เซอร์นี้ ไม่มีการส่งข้อมูลออกไป",
  },
} as const;

export default async function DeeplinkTestPage() {
  const lang = await resolveLang();
  const t = STR[lang];

  return (
    <div className="bg-background text-foreground antialiased">
      <SiteHeader lang={lang} />

      <section className="relative overflow-hidden bg-[#1765B3] text-white">
        <div className="pointer-events-none absolute inset-0 -z-10" style={{ background: "radial-gradient(ellipse at top, #3f8ae0, #0f4f93 70%)" }} />
        <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6 lg:py-20">
          <Link href={localized("/developer", lang)} className="mb-5 inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-medium hover:bg-white/25">{t.back}</Link>
          <h1 className="text-[2rem] font-bold leading-[1.15] tracking-tight sm:text-[2.6rem]">{t.title}</h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/75">{t.intro}</p>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 sm:py-20">
        <DeeplinkTester lang={lang} />
      </section>

      <section className="bg-muted/30 px-4 py-16 sm:px-6 sm:py-20">
        <DeeplinkGuide lang={lang} />
      </section>

      <SiteFooter lang={lang} />
    </div>
  );
}
