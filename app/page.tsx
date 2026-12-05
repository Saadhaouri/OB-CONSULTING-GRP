import { CaseStudies } from "@/components/sections/case-studies";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/sections/footer";
import { Header } from "@/components/sections/header";
import { Hero } from "@/components/sections/hero";
import { Process } from "@/components/sections/process";
import { Services } from "@/components/sections/services";
import { Stats } from "@/components/sections/stats";
import { TechMarquee } from "@/components/sections/tech-marquee";
import { WhyUs } from "@/components/sections/why-us";
import { defaultLocale, getDictionary } from "@/content/i18n";

export default function Home() {
  // TODO(i18n): read the locale from the route (app/[locale]/page.tsx) once FR/AR exist.
  const locale = defaultLocale;
  const dict = getDictionary(locale);

  return (
    <>
      <Header dict={dict} />
      <main id="main">
        <Hero dict={dict} locale={locale} />
        <Services dict={dict} locale={locale} />
        <Process dict={dict} locale={locale} />
        <TechMarquee dict={dict} />
        <CaseStudies dict={dict} locale={locale} />
        <Stats dict={dict} locale={locale} />
        <WhyUs dict={dict} locale={locale} />
        <Contact dict={dict} locale={locale} />
      </main>
      <Footer dict={dict} />
    </>
  );
}
