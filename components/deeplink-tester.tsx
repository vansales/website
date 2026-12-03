"use client";

import { useEffect, useRef, useState } from "react";
import { Input, Button, Alert, AlertDescription } from "@vansales/design-system";
import { type Lang } from "@/lib/use-lang";

/**
 * vansales.ai/developer/deeplink-test — builds a vansales:// link the way a partner app does: the
 * partner app's name and key, as registered for the customer company in Vansales Ops, plus the page.
 * The Vansales app opens the page only when the app and key match; the user still signs in themselves.
 * Nothing is sent anywhere: the link is built in this browser.
 */

type Target = "home" | "sales" | "customers";
const QR_SRC = "https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js";

const STR = {
  en: {
    s1: "1. Partner app",
    app: "App name",
    appP: "The app name registered with Vansales",
    key: "Key",
    keyP: "The 32-character key you received when the app was registered",
    keyHint: "The Vansales team registers the app name and key for the customer company.",
    s2: "2. Choose the page to open",
    page: "Page to open",
    targets: { home: "Home", sales: "Sales", customers: "Customers" } as Record<Target, string>,
    targetHints: {
      home: "Opens the app's main page, where the user chooses a service such as Sales.",
      sales: "Opens the main page of the Sales service.",
      customers: "Opens the customers page: the customer list, or one customer's details when a customer code is given.",
    } as Record<Target, string>,
    customerCode: "Customer code",
    customerCodeP: "For example CUS00001",
    customerCodeHint: "Optional. Without a code, the app opens the customer list. With a code, it opens that customer's details; if the code is not found, the customer list opens instead.",
    make: "Create link",
    needApp: "Enter the app name and its key.",
    s3: "3. Result",
    open: "Open link",
    copy: "Copy link",
    copied: "Copied",
    copyFailed: "Could not copy",
    expect: "Expected result: the app opens the chosen page. If nobody is signed in, the app shows the sign-in page first.",
    scan: "Scan the QR code with the camera of a phone that has the Vansales app.",
  },
  th: {
    s1: "1. แอปพันธมิตร",
    app: "ชื่อแอป",
    appP: "ชื่อแอปที่ลงทะเบียนกับ Vansales",
    key: "คีย์",
    keyP: "คีย์ 32 ตัวอักษรที่ได้รับเมื่อลงทะเบียนแอป",
    keyHint: "ทีม Vansales เป็นผู้ลงทะเบียนชื่อแอปและคีย์ให้แก่บริษัทลูกค้า",
    s2: "2. เลือกหน้าที่จะเปิด",
    page: "หน้าที่จะเปิด",
    targets: { home: "หน้าหลัก", sales: "งานขาย", customers: "ลูกค้า" } as Record<Target, string>,
    targetHints: {
      home: "เปิดหน้าหลักของแอป ซึ่งผู้ใช้เลือกบริการที่ต้องการ เช่น งานขาย",
      sales: "เปิดหน้าหลักของบริการงานขาย",
      customers: "เปิดหน้าลูกค้า: รายการลูกค้า หรือหน้าข้อมูลลูกค้ารายเดียวเมื่อระบุรหัสลูกค้า",
    } as Record<Target, string>,
    customerCode: "รหัสลูกค้า",
    customerCodeP: "เช่น CUS00001",
    customerCodeHint: "ไม่บังคับ หากไม่ระบุรหัส แอปจะเปิดรายการลูกค้า หากระบุรหัส แอปจะเปิดหน้าข้อมูลของลูกค้ารายนั้น และหากไม่พบรหัสดังกล่าว แอปจะเปิดรายการลูกค้าแทน",
    make: "สร้างลิงก์",
    needApp: "โปรดกรอกชื่อแอปและคีย์",
    s3: "3. ผลลัพธ์",
    open: "เปิดลิงก์",
    copy: "คัดลอกลิงก์",
    copied: "คัดลอกแล้ว",
    copyFailed: "คัดลอกไม่สำเร็จ",
    expect: "ผลที่ควรได้: แอปเปิดหน้าที่เลือก หากยังไม่ได้เข้าสู่ระบบ แอปจะแสดงหน้าเข้าสู่ระบบก่อน",
    scan: "สแกน QR ด้วยกล้องโทรศัพท์ที่ติดตั้งแอป Vansales",
  },
};

type QrLib = (type: number, level: string) => { addData(s: string): void; make(): void; createImgTag(cell: number, margin: number): string };

const seg = (on: boolean) =>
  `flex-1 rounded-lg border px-3 py-2.5 text-sm transition ${on ? "border-primary bg-primary/10 font-semibold text-primary" : "bg-background text-foreground hover:bg-muted"}`;

export function DeeplinkTester({ lang }: { lang: Lang }) {
  const t = STR[lang];
  const [app, setApp] = useState("");
  const [key, setKey] = useState("");
  const [target, setTarget] = useState<Target>("customers");
  const [customerCode, setCustomerCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [link, setLink] = useState<string | null>(null);
  const [copyLabel, setCopyLabel] = useState(t.copy);
  const [qrHtml, setQrHtml] = useState("");
  const resultRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if ((window as unknown as { qrcode?: QrLib }).qrcode || document.querySelector(`script[src="${QR_SRC}"]`)) return;
    const s = document.createElement("script");
    s.src = QR_SRC;
    s.async = true;
    s.crossOrigin = "anonymous";
    s.referrerPolicy = "no-referrer";
    document.head.appendChild(s);
  }, []);

  useEffect(() => {
    if (!link) return setQrHtml("");
    const qr = (window as unknown as { qrcode?: QrLib }).qrcode;
    if (!qr) return setQrHtml("");
    const q = qr(0, "M");
    q.addData(link);
    q.make();
    setQrHtml(q.createImgTag(6, 8));
    resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [link]);

  function linkFor(withApp: boolean, k = key.trim()) {
    const q: string[] = [];
    const code = customerCode.trim();
    if (target === "customers" && code) q.push(`code=${encodeURIComponent(code)}`);
    if (withApp) q.push(`app=${encodeURIComponent(app.trim())}`, `key=${encodeURIComponent(k)}`);
    return `vansales://${target}${q.length ? `?${q.join("&")}` : ""}`;
  }

  function make() {
    setError(null);
    if (!app.trim() || !key.trim()) return setError(t.needApp);
    setLink(linkFor(true));
    setCopyLabel(t.copy);
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(link ?? "");
      setCopyLabel(t.copied);
    } catch {
      setCopyLabel(t.copyFailed);
    }
    setTimeout(() => setCopyLabel(t.copy), 1500);
  }

  return (
    <div className="grid gap-4">
      <div className="space-y-4 rounded-2xl border bg-card p-5 shadow-sm">
        <h2 className="text-lg font-semibold">{t.s1}</h2>
        <Input label={t.app} value={app} onChange={(e) => setApp(e.target.value)} placeholder={t.appP} autoComplete="off" spellCheck={false} />
        <Input label={t.key} hint={t.keyHint} value={key} onChange={(e) => setKey(e.target.value)} placeholder={t.keyP} autoComplete="off" spellCheck={false} className="font-mono placeholder:font-sans" />
      </div>

      <div className="space-y-4 rounded-2xl border bg-card p-5 shadow-sm">
        <h2 className="text-lg font-semibold">{t.s2}</h2>
        <div className="space-y-1.5">
          <span className="text-sm font-medium leading-none">{t.page}</span>
          <div className="flex gap-2" role="radiogroup" aria-label={t.page}>
            {(["home", "sales", "customers"] as const).map((v) => (
              <button key={v} type="button" role="radio" aria-checked={target === v} onClick={() => setTarget(v)} className={seg(target === v)}>
                {t.targets[v]}
              </button>
            ))}
          </div>
          <p className="text-xs text-muted-foreground">{t.targetHints[target]}</p>
        </div>
        {target === "customers" && (
          <Input label={t.customerCode} hint={t.customerCodeHint} value={customerCode} onChange={(e) => setCustomerCode(e.target.value)} placeholder={t.customerCodeP} autoComplete="off" spellCheck={false} />
        )}
        <Button type="button" size="lg" className="w-full" onClick={make}>{t.make}</Button>
        {error && (
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
      </div>

      {link && (
        <div ref={resultRef} className="space-y-4 rounded-2xl border bg-card p-5 shadow-sm">
          <h2 className="text-lg font-semibold">{t.s3}</h2>
          <div className="break-all rounded-lg bg-muted px-3 py-2.5 font-mono text-xs">{link}</div>
          <a href={link} className="block rounded-xl bg-primary px-4 py-4 text-center text-lg font-semibold text-primary-foreground hover:opacity-90">{t.open}</a>
          <Button type="button" variant="outline" onClick={copy}>{copyLabel}</Button>
          <p className="text-sm text-muted-foreground">{t.expect}</p>
          {qrHtml && (
            <div className="flex flex-col items-center gap-2">
              <div className="[&_img]:h-56 [&_img]:w-56 [&_img]:[image-rendering:pixelated]" dangerouslySetInnerHTML={{ __html: qrHtml }} />
              <p className="text-center text-xs text-muted-foreground">{t.scan}</p>
            </div>
          )}
        </div>
      )}

    </div>
  );
}
