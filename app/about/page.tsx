import type { Metadata } from "next";
import { resolveLang } from "@/lib/server-lang";
import CompanyPage from "@/components/about-page";

const META = {
  en: { title: "About", description: "The story behind Vansales — turning distribution from an art that relies on experience into a system you can measure, control and scale." },
  th: { title: "เกี่ยวกับเรา", description: "เรื่องราวของ Vansales ที่เปลี่ยนงานกระจายสินค้าจากศิลปะที่อาศัยประสบการณ์ ให้เป็นระบบที่วัดผล ควบคุม และขยายได้" },
};

export async function generateMetadata(): Promise<Metadata> {
  const m = META[await resolveLang()];
  return {
    title: m.title,
    description: m.description,
  };
}

export default async function Page() {
  return <CompanyPage initialLang={await resolveLang()} />;
}
