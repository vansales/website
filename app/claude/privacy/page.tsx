import type { Metadata } from "next";
import Link from "next/link";
import { resolveLang } from "@/lib/server-lang";
import { localized } from "@/lib/i18n";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

// PREVIEW ONLY (helpdesk #1978): privacy supplement for the Vansales plugin for Claude.
// Source: vansales/platform apps/web/src/content/claude/privacy-policy.th.md (draft 0.2), which still
// needs legal review. Per Jay (2026-12-10) the page follows /privacy: "Vansales", no entity name,
// no email, no address; contact goes through the contact form. noindex until release.

const META = {
  en: { title: "Privacy Policy: Vansales for Claude supplement", description: "How Vansales handles personal data when you use the Vansales plugin for Claude: what is sent to Claude, what we keep, and your choices." },
  th: { title: "นโยบายความเป็นส่วนตัว: ส่วนเพิ่มเติมสำหรับ Vansales for Claude", description: "Vansales จัดการข้อมูลส่วนบุคคลอย่างไรเมื่อใช้ปลั๊กอิน Vansales สำหรับ Claude ข้อมูลใดส่งให้ Claude ข้อมูลใดที่เราเก็บ และสิทธิ์ของท่าน" },
};

export async function generateMetadata(): Promise<Metadata> {
  const m = META[await resolveLang()];
  return { title: m.title, description: m.description, robots: { index: false, follow: false } };
}

type Section = { h: string; p?: string; ul?: string[]; ol?: string[]; p2?: string };

const STR = {
  en: {
    eyebrow: "Legal",
    title: "Privacy Policy: Vansales for Claude supplement",
    updated: "Last updated: 10 December 2026",
    introA: "This document supplements the",
    mainLink: "Vansales Privacy Policy",
    introB: "(the “main policy”). It applies only when a user connects Vansales to Claude, made by Anthropic, through the Vansales plugin for Claude.",
    introUl: [
      "Anything this document does not cover follows the main policy.",
      "If this document and the main policy conflict on a matter about Vansales for Claude, this document applies.",
    ],
    sections: [
      {
        h: "1. Our roles",
        ul: [
          "Customer business data (such as sales, shops and outstanding payments): the customer company is the controller and Vansales is the processor, acting on the company's instructions under the data processing agreement the company administrator accepts when switching the service on.",
          "User account data and usage logs: Vansales is the controller, under the main policy and this document.",
        ],
      },
      {
        h: "2. Data sent to Claude",
        p: "When a user asks a question, Claude calls the Vansales service and Vansales sends Claude only the data needed to answer it, for example:",
        ul: [
          "Sales amounts, product quantities, and the names of sales reps, routes or branches",
          "Shop names, shop codes, outstanding balances and credit limits",
          "Shop visit summaries",
        ],
        p2: "The data sent never goes beyond the user's permissions in Vansales and never includes passwords, card details, bank account details or sensitive personal data.",
      },
      {
        h: "3. Data Vansales keeps in addition to the main policy",
        ol: [
          "Call logs: company, user, service name, search conditions, number of items, time and outcome. Used for billing, quota control, security checks and troubleshooting. Kept for 12 months.",
          "Connection tokens: used to verify the user. Kept until they expire or are revoked.",
          "Agreement acceptance records: who accepted, when, IP address and document version, kept as evidence for as long as the service is used and for 5 years after.",
        ],
      },
      {
        h: "4. Data Vansales does not keep",
        ul: [
          "What users type in Claude, and Claude's answers",
          "The data sent to Claude for each request",
          "Conversation history, files or any other data in the user's Claude account",
        ],
      },
      {
        h: "5. Processing by Anthropic",
        p: "Claude is a service of Anthropic that the user or company chooses to use. Once data is sent to Claude, it is governed by the agreement between the user or company and Anthropic, and by Anthropic's privacy policy. Vansales does not control how data is kept or used on the Claude side.",
      },
      {
        h: "6. Transfers outside Thailand",
        p: "Anthropic may process data outside Thailand. The customer company acknowledges and permits this transfer when it switches the service on, under the data processing agreement.",
      },
      {
        h: "7. Your rights and how to stop",
        ul: [
          "Users can uninstall the Vansales plugin at any time from the Plugins menu in Claude.",
          "The company administrator can switch the service off at any time in Vansales. Once it is off, every user's connection ends immediately.",
          "Data subjects can exercise their rights under the Personal Data Protection Act B.E. 2562 (2019) through the channels in the main policy. For customer business data, Vansales passes the request to the customer company, as the controller, to decide.",
        ],
      },
      {
        h: "8. Security",
        p: "All connections are encrypted with HTTPS. Users sign in with their own Vansales account, permissions are checked on every request, and the number of requests is limited per user and per company.",
      },
      {
        h: "9. Changes to this document",
        p: "Vansales will notify company administrators in Vansales at least 30 days before any change that affects data subjects' rights.",
      },
    ] as Section[],
    anthropicLabel: "Anthropic's privacy policy",
    contactH: "10. Contact us",
    contactP: "For any privacy question about Vansales for Claude, or to exercise your rights, please use our",
    contactCta: "contact form",
  },
  th: {
    eyebrow: "ข้อกฎหมาย",
    title: "นโยบายความเป็นส่วนตัว: ส่วนเพิ่มเติมสำหรับ Vansales for Claude",
    updated: "ปรับปรุงล่าสุด: 10 ธันวาคม 2026",
    introA: "เอกสารนี้เป็นส่วนเพิ่มเติมของ",
    mainLink: "นโยบายความเป็นส่วนตัวของ Vansales",
    introB: "(“นโยบายหลัก”) และใช้เฉพาะเมื่อผู้ใช้เชื่อมต่อ Vansales กับ Claude ของ Anthropic ผ่านปลั๊กอิน Vansales สำหรับ Claude",
    introUl: [
      "เรื่องที่เอกสารนี้ไม่ได้ระบุ ให้เป็นไปตามนโยบายหลัก",
      "หากเอกสารนี้กับนโยบายหลักขัดกันในเรื่องที่เกี่ยวกับบริการ Vansales for Claude ให้ใช้เอกสารนี้",
    ],
    sections: [
      {
        h: "1. บทบาทในการจัดการข้อมูล",
        ul: [
          "ข้อมูลทางธุรกิจของบริษัทลูกค้า (เช่น ยอดขาย ร้านค้า ยอดค้างชำระ) บริษัทลูกค้าเป็นผู้ควบคุมข้อมูลส่วนบุคคล และ Vansales เป็นผู้ประมวลผลตามคำสั่งของบริษัท ตามข้อตกลงการประมวลผลข้อมูลที่ผู้ดูแลระบบของบริษัทยอมรับเมื่อเปิดบริการ",
          "ข้อมูลบัญชีผู้ใช้และบันทึกการใช้งาน Vansales เป็นผู้ควบคุมข้อมูลส่วนบุคคล ตามนโยบายหลักและเอกสารนี้",
        ],
      },
      {
        h: "2. ข้อมูลที่ส่งให้ Claude",
        p: "เมื่อผู้ใช้สอบถาม Claude จะเรียกบริการของ Vansales และ Vansales จะส่งให้ Claude เฉพาะข้อมูลที่ใช้ตอบคำถามนั้น เช่น",
        ul: [
          "ยอดขาย จำนวนสินค้า และชื่อพนักงานขาย สายการขาย หรือสาขา",
          "ชื่อร้านค้า รหัสร้านค้า ยอดค้างชำระ และวงเงินเครดิต",
          "สรุปการเข้าเยี่ยมร้านค้า",
        ],
        p2: "ข้อมูลที่ส่งไม่เกินสิทธิ์ของผู้ใช้ในระบบ Vansales และไม่รวมรหัสผ่าน ข้อมูลบัตร ข้อมูลบัญชีธนาคาร หรือข้อมูลส่วนบุคคลที่มีความอ่อนไหว",
      },
      {
        h: "3. ข้อมูลที่ Vansales เก็บเพิ่มเติมจากนโยบายหลัก",
        ol: [
          "บันทึกการเรียกใช้: บริษัท ผู้ใช้ ชื่อบริการ เงื่อนไขที่ใช้ค้นหา จำนวนรายการ เวลา และผลลัพธ์ เพื่อคิดค่าบริการ ควบคุมโควตา ตรวจสอบความปลอดภัย และแก้ไขปัญหา เก็บไว้ 12 เดือน",
          "โทเค็นการเชื่อมต่อ: เพื่อยืนยันตัวตนผู้ใช้ เก็บไว้จนกว่าจะหมดอายุหรือถูกยกเลิก",
          "บันทึกการยอมรับข้อตกลง: ผู้ยอมรับ เวลา หมายเลข IP และเวอร์ชันของเอกสาร เพื่อเป็นหลักฐาน เก็บไว้ตลอดระยะเวลาที่ใช้บริการและต่อไปอีก 5 ปี",
        ],
      },
      {
        h: "4. ข้อมูลที่ Vansales ไม่เก็บ",
        ul: [
          "ข้อความที่ผู้ใช้พิมพ์ใน Claude และคำตอบของ Claude",
          "ข้อมูลที่ส่งให้ Claude ในแต่ละครั้ง",
          "ประวัติการสนทนา ไฟล์ หรือข้อมูลอื่นในบัญชี Claude ของผู้ใช้",
        ],
      },
      {
        h: "5. การประมวลผลโดย Anthropic",
        p: "Claude เป็นบริการของ Anthropic ที่ผู้ใช้หรือบริษัทเลือกใช้เอง ข้อมูลที่ส่งให้ Claude แล้วอยู่ภายใต้ข้อตกลงระหว่างผู้ใช้หรือบริษัทกับ Anthropic และนโยบายความเป็นส่วนตัวของ Anthropic โดย Vansales ไม่ได้ควบคุมการเก็บรักษาหรือการใช้ข้อมูลในฝั่ง Claude",
      },
      {
        h: "6. การส่งข้อมูลไปต่างประเทศ",
        p: "Anthropic อาจประมวลผลข้อมูลนอกประเทศไทย บริษัทลูกค้ารับทราบและอนุญาตการส่งข้อมูลดังกล่าวเมื่อเปิดบริการ ตามข้อตกลงการประมวลผลข้อมูล",
      },
      {
        h: "7. สิทธิ์ของเจ้าของข้อมูลและการยกเลิก",
        ul: [
          "ผู้ใช้ถอนการติดตั้งปลั๊กอิน Vansales ได้ทุกเมื่อจากเมนู Plugins ใน Claude",
          "ผู้ดูแลระบบของบริษัทปิดบริการได้ทุกเมื่อใน Vansales เมื่อปิดแล้ว การเชื่อมต่อของผู้ใช้ทุกคนจะถูกยกเลิกทันที",
          "เจ้าของข้อมูลใช้สิทธิ์ตามพระราชบัญญัติคุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562 ได้ตามช่องทางในนโยบายหลัก สำหรับข้อมูลทางธุรกิจของบริษัทลูกค้า Vansales จะส่งคำขอให้บริษัทซึ่งเป็นผู้ควบคุมข้อมูลพิจารณา",
        ],
      },
      {
        h: "8. ความปลอดภัย",
        p: "การเชื่อมต่อทั้งหมดเข้ารหัสด้วย HTTPS ผู้ใช้ต้องเข้าสู่ระบบด้วยบัญชี Vansales ของตนเอง ระบบตรวจสอบสิทธิ์ทุกครั้งที่มีการเรียกใช้ และจำกัดปริมาณการเรียกใช้ต่อผู้ใช้และต่อบริษัท",
      },
      {
        h: "9. การเปลี่ยนแปลงเอกสารนี้",
        p: "Vansales จะแจ้งผู้ดูแลระบบของบริษัทในระบบ Vansales ล่วงหน้าไม่น้อยกว่า 30 วัน ก่อนการเปลี่ยนแปลงที่มีผลต่อสิทธิ์ของเจ้าของข้อมูล",
      },
    ] as Section[],
    anthropicLabel: "นโยบายความเป็นส่วนตัวของ Anthropic",
    contactH: "10. ติดต่อเรา",
    contactP: "หากมีคำถามเรื่องความเป็นส่วนตัวเกี่ยวกับ Vansales for Claude หรือต้องการใช้สิทธิ์ของท่าน โปรดติดต่อผ่าน",
    contactCta: "แบบฟอร์มติดต่อ",
  },
};

export default async function ClaudePrivacyPage() {
  const lang = await resolveLang();
  const t = STR[lang];
  const muted = "leading-relaxed text-muted-foreground";
  const link = "font-medium text-primary underline underline-offset-2";

  return (
    <div className="bg-background text-foreground antialiased">
      <SiteHeader lang={lang} />

      <section className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-20">
        <span className="inline-block rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground">{t.eyebrow}</span>
        <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">{t.title}</h1>
        <p className="mt-2 text-sm text-muted-foreground">{t.updated}</p>
        <p className="mt-4 text-lg text-muted-foreground">
          {t.introA}{" "}
          <Link href={localized("/privacy", lang)} className={link}>{t.mainLink}</Link>{" "}
          {t.introB}
        </p>
        <ul className={`mt-3 list-disc space-y-1.5 pl-5 ${muted}`}>
          {t.introUl.map((li) => <li key={li}>{li}</li>)}
        </ul>

        {t.sections.map((s) => (
          <div key={s.h}>
            <h2 className="mt-10 text-xl font-semibold">{s.h}</h2>
            {s.p && <p className={`mt-3 ${muted}`}>{s.p}</p>}
            {s.ul && (
              <ul className={`mt-3 list-disc space-y-1.5 pl-5 ${muted}`}>
                {s.ul.map((li) => <li key={li}>{li}</li>)}
              </ul>
            )}
            {s.ol && (
              <ol className={`mt-3 list-decimal space-y-1.5 pl-5 ${muted}`}>
                {s.ol.map((li) => <li key={li}>{li}</li>)}
              </ol>
            )}
            {s.p2 && <p className={`mt-3 ${muted}`}>{s.p2}</p>}
            {s.h.startsWith("5.") && (
              <p className={`mt-3 ${muted}`}>
                <a href="https://www.anthropic.com/legal/privacy" target="_blank" rel="noopener" className={link}>{t.anthropicLabel}</a>
              </p>
            )}
          </div>
        ))}

        <h2 className="mt-10 text-xl font-semibold">{t.contactH}</h2>
        <p className={`mt-3 ${muted}`}>
          {t.contactP}{" "}
          <Link href={localized("/#contact", lang)} className={link}>{t.contactCta}</Link>.
        </p>
      </section>

      <SiteFooter lang={lang} />
    </div>
  );
}
