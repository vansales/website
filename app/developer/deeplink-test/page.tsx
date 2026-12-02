import type { Metadata } from "next";
import Link from "next/link";
import { resolveLang } from "@/lib/server-lang";
import { localized } from "@/lib/i18n";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { DeeplinkTester } from "@/components/deeplink-tester";

export const metadata: Metadata = {
  title: "Deep link test",
  description: "Build a vansales:// link that opens the Vansales app on a chosen page.",
  robots: { index: false, follow: false },
};

const STR = {
  en: {
    back: "Developers",
    title: "Deep link test",
    intro: "Build a vansales:// link that opens the Vansales app, optionally signing the salesperson in with a one-time code. Nothing you type is stored; it is sent only to the Vansales server you choose.",
  },
  th: {
    back: "นักพัฒนา",
    title: "ทดสอบ Deep link",
    intro: "สร้างลิงก์ vansales:// เพื่อเปิดแอป Vansales และเลือกให้พนักงานขายเข้าสู่ระบบด้วยรหัสแบบใช้ครั้งเดียวได้ ข้อมูลที่กรอกจะไม่ถูกบันทึก และส่งไปยังเซิร์ฟเวอร์ Vansales ที่เลือกเท่านั้น",
  },
} as const;

export default async function DeeplinkTestPage() {
  const lang = await resolveLang();
  const t = STR[lang];

  return (
    <div className="bg-background text-foreground antialiased">
      <SiteHeader lang={lang} />

      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20">
        <Link href={localized("/developer", lang)} className="inline-block rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground hover:opacity-90">{t.back}</Link>
        <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">{t.title}</h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{t.intro}</p>
        <DeeplinkTester lang={lang} />
      </section>

      <SiteFooter lang={lang} />
    </div>
  );
}
