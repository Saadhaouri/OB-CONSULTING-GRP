import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LegalPage } from "@/components/legal/legal-page";
import { getDictionary, isRoutedLocale } from "@/content/i18n";
import { privacyPolicy } from "@/content/legal";
import { pageMetadata } from "@/lib/page-metadata";

type Params = Promise<{ lang: string }>;
const PAGE = "/privacy";

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang } = await params;
  const locale = isRoutedLocale(lang) ? lang : "en";
  const dict = getDictionary(locale);
  return pageMetadata(locale, PAGE, `${dict.legal.privacyTitle} | ${dict.brand.name}`, dict.legal.privacyDescription);
}

export default async function Page({ params }: { params: Params }) {
  const { lang } = await params;
  if (!isRoutedLocale(lang)) notFound();
  const dict = getDictionary(lang);
  return <LegalPage dict={dict} locale={lang} page={PAGE} title={dict.legal.privacyTitle} sections={privacyPolicy} />;
}
