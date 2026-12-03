import Link from "next/link";
import type { Lang } from "@/lib/use-lang";
import { localized } from "@/lib/i18n";

/**
 * vansales.ai/developer/deeplink-test — the partner guide (same content as the one-page partner
 * document): getting the app name and key, the link format, what the Vansales app does, how to open
 * a link, and how to test.
 */
type Row = [string, string, string];

const STR = {
  en: {
    title: "Partner guide",
    contact: "Contact the Vansales team",
    s1: "1. Get the app name and key",
    s1p: [
      "Contact the Vansales team to register your app for each customer company. You receive an app name and a 32-character key.",
      "Keys are per customer company. If you work with several Vansales customers, keep each customer's key and send that customer's key in the link.",
      "The key is shown only once. Keep it safe, and don't share links or QR images that contain it. If it is lost or leaked, ask the Vansales team for a new key; the old key stops working at once.",
    ],
    s2: "2. Link format",
    cols: ["Page", "Example link", "In the Vansales app"],
    rows: [
      ["Home", "vansales://home?app=<app>&key=<key>", "Opens the app's main page, where the user chooses a service such as Sales."],
      ["Sales", "vansales://sales?app=<app>&key=<key>", "Opens the main page of the Sales service."],
      ["Customers", "vansales://customers?app=<app>&key=<key>", "Opens the customer list of the signed-in salesperson."],
      ["One customer", "vansales://customers?code=<customer code>&app=<app>&key=<key>", "Opens that customer's details. If the code is not in the salesperson's customers, the customer list opens instead."],
    ] as Row[],
    params: [
      ["app", "The registered app name (not case-sensitive)."],
      ["key", "The key of that customer company."],
      ["code", "Optional. The customer code in Vansales, for the customers page only. Without it, the customer list opens."],
    ],
    encode: "Values that contain spaces or special characters must be URL-encoded before they go into the link.",
    s3: "3. Results in the Vansales app",
    cols3: ["Situation", "Result"],
    rows3: [
      ["App name and key are correct and the salesperson is signed in", "Opens the page at once, also without an internet connection."],
      ["App name and key are correct but nobody is signed in", "Shows the sign-in page. After the salesperson signs in, the page opens."],
      ["No app name or key, a wrong key, or an app not registered for that company", "Opens no page and says the link is not allowed."],
      ["The customer code is not one of the salesperson's customers", "Shows the customer list instead, and no other customer's data is shown."],
    ],
    s4: "4. Opening the link",
    open: [
      ["Android (Kotlin)", "startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(link)))", ""],
      ["iOS (Swift)", "if let url = URL(string: link) { UIApplication.shared.open(url) }", "Add vansales to LSApplicationQueriesSchemes if you call canOpenURL."],
      ["Web / Flutter / React Native", '<a href="vansales://…">  ·  url_launcher  ·  Linking.openURL', ""],
    ],
    s5: "5. Testing",
    s5p: [
      "Use the test page above: enter the app name, key and customer code, then open the link or scan the QR code with a phone.",
      "Use the Vansales app version 5.4.33 or later, signed in with a salesperson account of the customer company your app is registered for.",
      "If the phone does not have the Vansales app, the link cannot open. Check first, or ask the user to install the app from Google Play or the App Store.",
    ],
  },
  th: {
    title: "คู่มือสำหรับพันธมิตร",
    contact: "ติดต่อทีม Vansales",
    s1: "1. ขอชื่อแอปและคีย์",
    s1p: [
      "ติดต่อทีม Vansales เพื่อลงทะเบียนแอปของท่านให้แก่บริษัทลูกค้าแต่ละราย ท่านจะได้รับชื่อแอปและคีย์ 32 ตัวอักษร",
      "คีย์แยกตามบริษัทลูกค้า หากท่านทำงานกับลูกค้า Vansales หลายราย ให้เก็บคีย์ของแต่ละรายแยกกัน และส่งคีย์ของลูกค้ารายนั้นในลิงก์",
      "ระบบแสดงคีย์เพียงครั้งเดียว โปรดเก็บรักษาไว้อย่างปลอดภัย และไม่ควรแชร์ลิงก์หรือภาพ QR ที่มีคีย์ หากคีย์สูญหายหรือรั่วไหล โปรดแจ้งทีม Vansales เพื่อออกคีย์ใหม่ คีย์เดิมจะใช้งานไม่ได้ทันที",
    ],
    s2: "2. รูปแบบลิงก์",
    cols: ["หน้า", "ตัวอย่างลิงก์", "ผลในแอป Vansales"],
    rows: [
      ["หน้าหลัก", "vansales://home?app=<ชื่อแอป>&key=<คีย์>", "เปิดหน้าหลักของแอป ซึ่งผู้ใช้เลือกบริการที่ต้องการ เช่น งานขาย"],
      ["งานขาย", "vansales://sales?app=<ชื่อแอป>&key=<คีย์>", "เปิดหน้าหลักของบริการงานขาย"],
      ["ลูกค้า", "vansales://customers?app=<ชื่อแอป>&key=<คีย์>", "เปิดรายการลูกค้าของพนักงานที่เข้าสู่ระบบ"],
      ["ลูกค้ารายเดียว", "vansales://customers?code=<รหัสลูกค้า>&app=<ชื่อแอป>&key=<คีย์>", "เปิดหน้าข้อมูลของลูกค้ารายนั้น หากไม่พบรหัสในรายชื่อลูกค้าของพนักงาน จะเปิดรายการลูกค้าแทน"],
    ] as Row[],
    params: [
      ["app", "ชื่อแอปที่ลงทะเบียน ไม่แยกตัวพิมพ์ใหญ่และตัวพิมพ์เล็ก"],
      ["key", "คีย์ของบริษัทลูกค้ารายนั้น"],
      ["code", "ไม่บังคับ รหัสลูกค้าใน Vansales ใช้กับหน้าลูกค้าเท่านั้น หากไม่ระบุ แอปจะเปิดรายการลูกค้า"],
    ],
    encode: "ค่าที่มีเว้นวรรคหรืออักขระพิเศษ ต้องเข้ารหัสแบบ URL (URL encoding) ก่อนใส่ในลิงก์",
    s3: "3. ผลลัพธ์ในแอป Vansales",
    cols3: ["สถานการณ์", "ผล"],
    rows3: [
      ["ชื่อแอปและคีย์ถูกต้อง และพนักงานเข้าสู่ระบบอยู่", "เปิดหน้าที่ระบุทันที ใช้งานได้แม้ไม่มีการเชื่อมต่ออินเทอร์เน็ต"],
      ["ชื่อแอปและคีย์ถูกต้อง แต่ยังไม่ได้เข้าสู่ระบบ", "แสดงหน้าเข้าสู่ระบบ เมื่อพนักงานเข้าสู่ระบบแล้วจึงเปิดหน้าที่ระบุ"],
      ["ไม่มีชื่อแอปหรือคีย์ คีย์ไม่ถูกต้อง หรือแอปไม่ได้ลงทะเบียนกับบริษัทนั้น", "ไม่เปิดหน้าใด และแจ้งว่าลิงก์ไม่ได้รับอนุญาต"],
      ["รหัสลูกค้าไม่ใช่ลูกค้าของพนักงานคนนั้น", "แสดงรายการลูกค้าแทน และไม่แสดงข้อมูลของลูกค้ารายอื่น"],
    ],
    s4: "4. ตัวอย่างการเปิดลิงก์",
    open: [
      ["Android (Kotlin)", "startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(link)))", ""],
      ["iOS (Swift)", "if let url = URL(string: link) { UIApplication.shared.open(url) }", "เพิ่ม vansales ใน LSApplicationQueriesSchemes หากเรียก canOpenURL"],
      ["เว็บ / Flutter / React Native", '<a href="vansales://…">  ·  url_launcher  ·  Linking.openURL', ""],
    ],
    s5: "5. การทดสอบ",
    s5p: [
      "ใช้หน้าทดสอบด้านบน กรอกชื่อแอป คีย์ และรหัสลูกค้า แล้วเปิดลิงก์หรือสแกน QR ด้วยโทรศัพท์",
      "ใช้แอป Vansales เวอร์ชัน 5.4.33 ขึ้นไป และเข้าสู่ระบบด้วยบัญชีพนักงานของบริษัทลูกค้าที่ลงทะเบียนแอปของท่าน",
      "หากโทรศัพท์ไม่มีแอป Vansales ลิงก์จะเปิดไม่ได้ โปรดตรวจสอบก่อนเปิดลิงก์ หรือแจ้งให้ผู้ใช้ติดตั้งแอปจาก Google Play หรือ App Store",
    ],
  },
} as const;

const card = "space-y-3";
const th = "border-b bg-muted px-3 py-2 text-left text-xs font-semibold";
const td = "border-b px-3 py-2 align-top text-sm";
const code = "rounded bg-muted px-1.5 py-0.5 font-mono text-xs";

/** Break a link only before ? and & — never inside a word (Thai placeholders broke mid-word). */
function wrapLink(link: string) {
  return link.split(/(?=[?&])/).map((part, i) => (
    <span key={i}>
      {i > 0 && <wbr />}
      <span className="whitespace-nowrap">{part}</span>
    </span>
  ));
}

export function DeeplinkGuide({ lang }: { lang: Lang }) {
  const t = STR[lang];
  return (
    <div className="space-y-10">
      <h2 className="text-2xl font-bold tracking-tight">{t.title}</h2>

      <div className={card}>
        <h3 className="text-lg font-semibold tracking-tight">{t.s1}</h3>
        <ul className="list-disc space-y-1.5 pl-5 text-sm text-muted-foreground">
          {t.s1p.map((x) => (
            <li key={x}>
              {x.startsWith(t.contact) ? (
                <>
                  <Link href={localized("/support", lang)} className="font-medium text-primary underline underline-offset-2">{t.contact}</Link>
                  {x.slice(t.contact.length)}
                </>
              ) : (
                x
              )}
            </li>
          ))}
        </ul>
      </div>

      <div className={card}>
        <h3 className="text-lg font-semibold tracking-tight">{t.s2}</h3>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse">
            <thead><tr>{t.cols.map((c) => <th key={c} className={th}>{c}</th>)}</tr></thead>
            <tbody>
              {t.rows.map(([a, b, c]) => (
                <tr key={a}><td className={`${td} font-medium`}>{a}</td><td className={td}><span className={code}>{wrapLink(b)}</span></td><td className={`${td} text-muted-foreground`}>{c}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <ul className="space-y-1.5 text-sm text-muted-foreground">
          {t.params.map(([k, v]) => <li key={k}><span className={code}>{k}</span> {v}</li>)}
          <li>{t.encode}</li>
        </ul>
      </div>

      <div className={card}>
        <h3 className="text-lg font-semibold tracking-tight">{t.s3}</h3>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[480px] border-collapse">
            <thead><tr>{t.cols3.map((c) => <th key={c} className={th}>{c}</th>)}</tr></thead>
            <tbody>{t.rows3.map(([a, b]) => <tr key={a}><td className={td}>{a}</td><td className={`${td} text-muted-foreground`}>{b}</td></tr>)}</tbody>
          </table>
        </div>
      </div>

      <div className={card}>
        <h3 className="text-lg font-semibold tracking-tight">{t.s4}</h3>
        {t.open.map(([h, c, n]) => (
          <div key={h} className="space-y-1">
            <p className="text-sm font-medium">{h}</p>
            <div className="break-all rounded-lg bg-muted px-3 py-2 font-mono text-xs">{c}</div>
            {n && <p className="text-xs text-muted-foreground">{n}</p>}
          </div>
        ))}
      </div>

      <div className={card}>
        <h3 className="text-lg font-semibold tracking-tight">{t.s5}</h3>
        <ul className="list-disc space-y-1.5 pl-5 text-sm text-muted-foreground">{t.s5p.map((x) => <li key={x}>{x}</li>)}</ul>
      </div>
    </div>
  );
}
