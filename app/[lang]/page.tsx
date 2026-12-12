import { CostSimulator } from "@/components/sections/cost-simulator";
import { MigrationDiagnostic } from "@/components/sections/migration-diagnostic";
import { CaseStudies } from "@/components/sections/case-studies";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/sections/footer";
import { LogoIntro } from "@/components/intro/logo-intro";
import { Header } from "@/components/sections/header";
import { Migration } from "@/components/sections/migration";
import { Hero } from "@/components/sections/hero";
import { Problem } from "@/components/sections/problem";
import { Process } from "@/components/sections/process";
import { Services } from "@/components/sections/services";
import { Stats } from "@/components/sections/stats";
import { TechMarquee } from "@/components/sections/tech-marquee";
import { WhyUs } from "@/components/sections/why-us";
import { notFound } from "next/navigation";
import { WhatsAppButton } from "@/components/contact/whatsapp-button";
import { OrganizationJsonLd } from "@/components/seo/json-ld";
import { getDictionary, isRoutedLocale } from "@/content/i18n";

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isRoutedLocale(lang)) notFound();
  const locale = lang;
  const dict = getDictionary(locale);

  return (
    <>
      <OrganizationJsonLd dict={dict} locale={locale} />
      <LogoIntro name={dict.brand.name} />
      <Header dict={dict} locale={locale} />
      <main id="main">
        <Hero dict={dict} locale={locale} />
        <Problem dict={dict} />
        <CostSimulator dict={dict} locale={locale} />
        <Process dict={dict} locale={locale} />
        <Migration dict={dict} />
        <MigrationDiagnostic dict={dict} locale={locale} />
        <Services dict={dict} locale={locale} />
        <TechMarquee dict={dict} />
        <CaseStudies dict={dict} locale={locale} />
        <Stats dict={dict} locale={locale} />
        <WhyUs dict={dict} locale={locale} />
        <Contact dict={dict} locale={locale} />
      </main>
      <Footer dict={dict} locale={locale} />
      <WhatsAppButton dict={dict} />
    </>
  );
}
