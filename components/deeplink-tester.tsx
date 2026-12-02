"use client";

import { useEffect, useRef, useState } from "react";
import { Input, Textarea, Button, Alert, AlertDescription } from "@vansales/design-system";
import { type Lang } from "@/lib/use-lang";

/**
 * vansales.ai/developer/deeplink-test — builds a vansales:// link that opens the Vansales staff app,
 * optionally with a one-time sign-in code from the Open API (POST /open-api/v1/app-links, 60 s, single use).
 * Everything runs in the browser: nothing typed is stored, and requests go only to the chosen server.
 */

const SERVERS = [
  { value: "https://app-test.vansales.ai", host: "app-test.vansales.ai" },
  { value: "https://app.vansales.ai", host: "app.vansales.ai" },
] as const;
type Target = "home" | "sales" | "customers";
const QR_SRC = "https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js";

const STR = {
  en: {
    s1: "1. Connection",
    server: "Server",
    serverName: { "app-test.vansales.ai": "Test", "app.vansales.ai": "Production" } as Record<string, string>,
    token: "Access token",
    tokenP: "Paste the access token (Bearer) here",
    tokenHint: 'The API key needs the "Issue app sign-in codes" permission (write:app-links).',
    getTokenToggle: "Get an access token with a client ID and client secret",
    clientId: "Client ID",
    clientSecret: "Client secret",
    getToken: "Get access token",
    s2: "2. Link",
    username: "Salesperson's username",
    usernameP: "Username or email used to sign in to Vansales",
    usernameHint: "Leave empty to only open the app. A signed-in salesperson goes straight to the page; a signed-out one sees the sign-in page first.",
    page: "Page to open",
    targets: { home: "Home", sales: "Sales", customers: "Customers" } as Record<Target, string>,
    customerCode: "Customer code",
    customerCodeP: "For example 1300602",
    customerCodeHint: "Leave empty to open the customer list.",
    make: "Create link",
    s3: "3. Link",
    open: "Open link",
    copy: "Copy link",
    copied: "Copied",
    copyFailed: "Could not copy",
    expiresIn: (s: string) => `The sign-in code expires in 0:${s} and can be used once.`,
    expired: "The sign-in code has expired. Create a new link.",
    scan: "Scan the QR code with the camera of a phone that has the Vansales app.",
    quick: "Links without a sign-in code",
    quickHint: "Signed in: the page opens straight away. Signed out: the sign-in page shows first, then the page.",
    needToken: "Enter an access token.",
    tokenFailed: "Could not get an access token: ",
    err: { 401: "The access token is invalid or has expired", 403: 'The API key does not have the "Issue app sign-in codes" permission (write:app-links)', 404: "No salesperson with this username in the API key's company", 429: "Too many requests. Wait a moment and try again" } as Record<number, string>,
    errOther: (s: number) => `The server answered ${s}`,
    errNetwork: "Could not reach the server",
  },
  th: {
    s1: "1. การเชื่อมต่อ",
    server: "เซิร์ฟเวอร์",
    serverName: { "app-test.vansales.ai": "ทดสอบ", "app.vansales.ai": "ระบบจริง" } as Record<string, string>,
    token: "Access token",
    tokenP: "วาง access token (Bearer) ที่นี่",
    tokenHint: 'API key ต้องมีสิทธิ์ "ออกรหัสเข้าใช้งานแอป" (write:app-links)',
    getTokenToggle: "ขอ access token ด้วย Client ID และ Client secret",
    clientId: "Client ID",
    clientSecret: "Client secret",
    getToken: "ขอ access token",
    s2: "2. ลิงก์ที่ต้องการ",
    username: "ชื่อผู้ใช้ของพนักงานขาย",
    usernameP: "ชื่อผู้ใช้หรืออีเมลที่ใช้เข้าสู่ระบบ Vansales",
    usernameHint: "เว้นว่างไว้เพื่อเปิดแอปเท่านั้น หากพนักงานขายเข้าสู่ระบบอยู่แล้วจะไปที่หน้านั้นทันที หากยังไม่ได้เข้าสู่ระบบจะแสดงหน้าเข้าสู่ระบบก่อน",
    page: "หน้าที่จะเปิด",
    targets: { home: "หน้าหลัก", sales: "ขาย", customers: "ลูกค้า" } as Record<Target, string>,
    customerCode: "รหัสลูกค้า",
    customerCodeP: "เช่น 1300602",
    customerCodeHint: "เว้นว่างไว้เพื่อเปิดรายการลูกค้า",
    make: "สร้างลิงก์",
    s3: "3. ลิงก์",
    open: "เปิดลิงก์",
    copy: "คัดลอกลิงก์",
    copied: "คัดลอกแล้ว",
    copyFailed: "คัดลอกไม่สำเร็จ",
    expiresIn: (s: string) => `รหัสเข้าสู่ระบบหมดอายุใน 0:${s} และใช้ได้ครั้งเดียว`,
    expired: "รหัสเข้าสู่ระบบหมดอายุแล้ว โปรดสร้างลิงก์ใหม่",
    scan: "สแกน QR ด้วยกล้องโทรศัพท์ที่ติดตั้งแอป Vansales",
    quick: "ลิงก์ที่ไม่ใช้รหัสเข้าสู่ระบบ",
    quickHint: "หากเข้าสู่ระบบอยู่แล้วจะเปิดหน้านั้นทันที หากยังไม่ได้เข้าสู่ระบบจะแสดงหน้าเข้าสู่ระบบก่อน แล้วจึงไปที่หน้านั้น",
    needToken: "โปรดกรอก access token",
    tokenFailed: "ขอ access token ไม่สำเร็จ: ",
    err: { 401: "access token ไม่ถูกต้องหรือหมดอายุ", 403: 'API key ไม่มีสิทธิ์ "ออกรหัสเข้าใช้งานแอป" (write:app-links)', 404: "ไม่พบพนักงานขายชื่อนี้ในบริษัทของ API key", 429: "เรียกใช้บ่อยเกินกำหนด โปรดรอสักครู่" } as Record<number, string>,
    errOther: (s: number) => `เซิร์ฟเวอร์ตอบกลับ ${s}`,
    errNetwork: "ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์ได้",
  },
};

type QrLib = (type: number, level: string) => { addData(s: string): void; make(): void; createImgTag(cell: number, margin: number): string };

const seg = (on: boolean) =>
  `flex-1 rounded-lg border px-3 py-2.5 text-sm transition ${on ? "border-primary bg-primary/10 font-semibold text-primary" : "bg-background text-foreground hover:bg-muted"}`;

export function DeeplinkTester({ lang }: { lang: Lang }) {
  const t = STR[lang];
  const [server, setServer] = useState<string>(SERVERS[0].value);
  const [token, setToken] = useState("");
  const [showCreds, setShowCreds] = useState(false);
  const [clientId, setClientId] = useState("");
  const [clientSecret, setClientSecret] = useState("");
  const [username, setUsername] = useState("");
  const [target, setTarget] = useState<Target>("customers");
  const [customerCode, setCustomerCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [link, setLink] = useState<string | null>(null);
  const [expiresAt, setExpiresAt] = useState<number | null>(null);
  const [now, setNow] = useState(() => Date.now());
  const [copyLabel, setCopyLabel] = useState(t.copy);
  const [qrHtml, setQrHtml] = useState("");
  const resultRef = useRef<HTMLDivElement>(null);

  // QR library from cdnjs, loaded once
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
    if (!expiresAt) return;
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, [expiresAt]);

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

  async function call<T>(path: string, init: RequestInit): Promise<T> {
    let res: Response;
    try {
      res = await fetch(server + path, init);
    } catch {
      throw new Error(t.errNetwork);
    }
    const body = await res.json().catch(() => null);
    if (!res.ok) {
      let m = body && (body.message || body.error_description || body.error);
      if (Array.isArray(m)) m = m.join(", ");
      throw new Error((t.err[res.status] ?? t.errOther(res.status)) + (m ? ` (${m})` : ""));
    }
    return body as T;
  }

  async function getToken() {
    setError(null);
    setBusy(true);
    try {
      const b = await call<{ access_token?: string }>("/open-api/v1/auth/token", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ grant_type: "client_credentials", client_id: clientId.trim(), client_secret: clientSecret.trim() }),
      });
      setToken(b.access_token ?? "");
      setClientSecret("");
    } catch (e) {
      setError(t.tokenFailed + (e as Error).message);
    }
    setBusy(false);
  }

  async function make() {
    setError(null);
    const q: string[] = [];
    const code = customerCode.trim();
    if (target === "customers" && code) q.push(`code=${encodeURIComponent(code)}`);
    const user = username.trim();
    setBusy(true);
    try {
      if (user) {
        if (!token.trim()) throw new Error(t.needToken);
        const b = await call<{ code: string; expiresAt: string }>("/open-api/v1/app-links", {
          method: "POST",
          headers: { "Content-Type": "application/json", Authorization: `Bearer ${token.trim()}` },
          body: JSON.stringify({ username: user, target: target + (q.length ? `?${q.join("&")}` : "") }),
        });
        q.push(`auth=${encodeURIComponent(b.code)}`);
        setExpiresAt(new Date(b.expiresAt).getTime());
        setNow(Date.now());
      } else {
        setExpiresAt(null);
      }
      setLink(`vansales://${target}${q.length ? `?${q.join("&")}` : ""}`);
      setCopyLabel(t.copy);
    } catch (e) {
      setError((e as Error).message);
    }
    setBusy(false);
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

  const left = expiresAt ? Math.max(0, Math.round((expiresAt - now) / 1000)) : null;

  return (
    <div className="mt-10 grid max-w-xl gap-4">
      <div className="space-y-4 rounded-2xl border bg-card p-5 shadow-sm">
        <h2 className="text-lg font-semibold">{t.s1}</h2>
        <div className="space-y-1.5">
          <span className="text-sm font-medium leading-none">{t.server}</span>
          <div className="flex gap-2" role="radiogroup" aria-label={t.server}>
            {SERVERS.map((s) => (
              <button key={s.value} type="button" role="radio" aria-checked={server === s.value} onClick={() => setServer(s.value)} className={seg(server === s.value)}>
                {t.serverName[s.host]}
                <span className="block text-xs font-normal text-muted-foreground">{s.host}</span>
              </button>
            ))}
          </div>
        </div>
        <Textarea label={t.token} hint={t.tokenHint} value={token} onChange={(e) => setToken(e.target.value)} placeholder={t.tokenP} rows={3} autoComplete="off" spellCheck={false} className="font-mono text-xs" />
        <button type="button" onClick={() => setShowCreds((v) => !v)} className="text-sm font-medium text-primary underline-offset-2 hover:underline" aria-expanded={showCreds}>
          {t.getTokenToggle}
        </button>
        {showCreds && (
          <div className="space-y-3 rounded-xl border p-4">
            <Input label={t.clientId} value={clientId} onChange={(e) => setClientId(e.target.value)} autoComplete="off" spellCheck={false} />
            <Input label={t.clientSecret} type="password" value={clientSecret} onChange={(e) => setClientSecret(e.target.value)} autoComplete="off" />
            <Button type="button" variant="outline" onClick={getToken} disabled={busy}>{t.getToken}</Button>
          </div>
        )}
      </div>

      <div className="space-y-4 rounded-2xl border bg-card p-5 shadow-sm">
        <h2 className="text-lg font-semibold">{t.s2}</h2>
        <Input label={t.username} hint={t.usernameHint} value={username} onChange={(e) => setUsername(e.target.value)} placeholder={t.usernameP} autoComplete="off" spellCheck={false} />
        <div className="space-y-1.5">
          <span className="text-sm font-medium leading-none">{t.page}</span>
          <div className="flex gap-2" role="radiogroup" aria-label={t.page}>
            {(["home", "sales", "customers"] as const).map((v) => (
              <button key={v} type="button" role="radio" aria-checked={target === v} onClick={() => setTarget(v)} className={seg(target === v)}>
                {t.targets[v]}
              </button>
            ))}
          </div>
        </div>
        {target === "customers" && (
          <Input label={t.customerCode} hint={t.customerCodeHint} value={customerCode} onChange={(e) => setCustomerCode(e.target.value)} placeholder={t.customerCodeP} autoComplete="off" spellCheck={false} />
        )}
        <Button type="button" size="lg" className="w-full" onClick={make} disabled={busy}>{t.make}</Button>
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
          {left !== null && <p className={`text-sm ${left === 0 ? "text-destructive" : "text-muted-foreground"}`}>{left === 0 ? t.expired : t.expiresIn(String(left).padStart(2, "0"))}</p>}
          {qrHtml && (
            <div className="flex flex-col items-center gap-2">
              <div className="[&_img]:h-52 [&_img]:w-52 [&_img]:[image-rendering:pixelated]" dangerouslySetInnerHTML={{ __html: qrHtml }} />
              <p className="text-center text-xs text-muted-foreground">{t.scan}</p>
            </div>
          )}
        </div>
      )}

      <div className="space-y-3 rounded-2xl border bg-card p-5 shadow-sm">
        <h2 className="text-lg font-semibold">{t.quick}</h2>
        <p className="text-sm text-muted-foreground">{t.quickHint}</p>
        {(["home", "sales", "customers"] as const).map((v) => (
          <a key={v} href={`vansales://${v}`} className="block rounded-lg bg-primary px-4 py-3 text-center text-sm font-medium text-primary-foreground hover:opacity-90">
            vansales://{v}
          </a>
        ))}
      </div>
    </div>
  );
}
