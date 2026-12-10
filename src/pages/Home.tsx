import { useI18n } from "../i18n/I18n";
import { SITE } from "../i18n/site";
import { Hero } from "../hero/Hero";
import { RevealHeading } from "../layout/Reveal";

/** Home: the Atlas hero (with the three track cards), then why the site exists. */
export function Home() {
  const { lang } = useI18n();
  const s = SITE[lang];
  return (
    <>
      <Hero />
      <section className="relative mx-auto max-w-[1360px] px-[var(--page-x)] pt-8 pb-28">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <RevealHeading as="h2" className="t-h2">
              {s.why.title}
            </RevealHeading>
          </div>
          <p className="t-body-l measure text-mist lg:col-span-6 lg:col-start-7">{s.why.body}</p>
        </div>
      </section>
    </>
  );
}
