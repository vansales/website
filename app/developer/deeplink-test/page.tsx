import type { Metadata } from "next";
import Link from "next/link";
import { resolveLang } from "@/lib/server-lang";
import { localized } from "@/lib/i18n";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { DeeplinkTester } from "@/components/deeplink-tester";
import { DeeplinkGuide } from "@/components/deeplink-guide";

const META = {
  en: { title: "Deep link test", description: "Build a vansales:// link with a partner app name and key that opens the Vansales app on a chosen page." },
  th: { title: "ทดสอบ Deep link", description: "สร้างลิงก์ vansales:// ด้วยชื่อแอปและคีย์ของแอปพันธมิตร เพื่อเปิดแอป Vansales ที่หน้าที่กำหนด" },
};

export async function generateMetadata(): Promise<Metadata> {
  const m = META[await resolveLang()];
  return {
    title: m.title,
    description: m.description,
    robots: { index: false, follow: false },
  };
}

const STR = {
  en: {
    back: "Developers",
    title: "Deep link test",
    intro: "Build a vansales:// link to test opening the Vansales app from a partner app, using the app name and key the Vansales team registered for the customer company. The app opens the chosen page only when the app name and key are correct, and the salesperson still signs in themselves. The link is built in this browser and nothing is sent.",
  },
  th: {
    back: "นักพัฒนา",
    title: "ทดสอบ Deep link",
    intro: "สร้างลิงก์ vansales:// เพื่อทดสอบการเปิดแอป Vansales จากแอปพันธมิตร โดยใช้ชื่อแอปและคีย์ที่ทีม Vansales ลงทะเบียนให้บริษัทลูกค้า แอปจะเปิดหน้าที่ระบุเมื่อชื่อแอปและคีย์ถูกต้องเท่านั้น และพนักงานขายยังต้องเข้าสู่ระบบด้วยตนเอง ลิงก์สร้างขึ้นภายในเบราว์เซอร์นี้และไม่มีการส่งข้อมูลออกไป",
  },
} as const;

export default async function DeeplinkTestPage() {
  const lang = await resolveLang();
  const t = STR[lang];

  return (
    <div className="bg-background text-foreground antialiased">
      <SiteHeader lang={lang} />

      <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20">
        <Link href={localized("/developer", lang)} className="text-sm font-medium text-muted-foreground transition hover:text-foreground">
          ← {t.back}
        </Link>
        <div className="mt-6 flex items-center gap-2 text-xs text-muted-foreground">
          <span className="rounded-full bg-primary/10 px-2 py-0.5 font-medium text-primary">{t.back}</span>
        </div>
        <h1 className="mt-3 text-3xl font-bold leading-tight tracking-tight sm:text-[2.5rem]">{t.title}</h1>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground [text-wrap:pretty]">{t.intro}</p>
        <div className="mt-10">
          <DeeplinkTester lang={lang} />
        </div>
        <div className="mt-14">
          <DeeplinkGuide lang={lang} />
        </div>
      </article>

      <SiteFooter lang={lang} />
    </div>
  );
}
