import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { positioning } from "@/content/positioning";
import { site } from "@/content/site";

const { page, stack } = positioning.factoryStatus;
const PATH = positioning.factoryStatus.link.href;

export function generateMetadata(): Metadata {
  const title = `${page.title} | JUNO Media`;

  return {
    title,
    description: page.metaDescription,
    alternates: { canonical: PATH },
    openGraph: {
      type: "article",
      title,
      description: page.metaDescription,
      url: PATH,
    },
  };
}

export default function FactoryPage() {
  // JSON-LD op dezelfde bron als de zichtbare pagina; geen tweede waarheid.
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: page.title,
    description: page.metaDescription,
    url: `${site.url}${PATH}`,
    inLanguage: site.locale,
    publisher: {
      "@type": "Organization",
      name: site.brand.name,
      url: site.url,
    },
    ...(page.agents.length > 0
      ? {
          about: page.agents.map((agent) => ({
            "@type": "SoftwareApplication",
            name: agent.name,
            applicationCategory: "BusinessApplication",
            description: agent.does,
          })),
        }
      : {}),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <main>
        <PageHero
          id="factory-hero"
          content={{
            eyebrow: positioning.factoryStatus.eyebrow,
            title: page.title,
            intro: page.intro,
          }}
        />

        <section
          className="factory-page"
          aria-labelledby="factory-agents-title"
        >
          <div className="site-container">
            <h2 id="factory-agents-title" className="factory-page__heading">
              {page.sections.agents}
            </h2>

            {page.agents.length === 0 ? (
              /* Eerlijke lege staat. De log per agent komt uit onze eigen
               productie en die is nog niet vastgelegd; hier iets neerzetten
               zou precies de mislukking zijn die deze pagina moet tonen. */
              <p className="factory-page__empty">{page.empty}</p>
            ) : (
              <ul className="factory-page__agents">
                {page.agents.map((agent) => (
                  <li key={agent.name} className="factory-agent">
                    <h3 className="factory-agent__name">{agent.name}</h3>
                    <dl className="factory-agent__fields">
                      <div>
                        <dt>{page.fields.does}</dt>
                        <dd>{agent.does}</dd>
                      </div>
                      <div>
                        <dt>{page.fields.cadence}</dt>
                        <dd>{agent.cadence}</dd>
                      </div>
                      <div>
                        <dt>{page.fields.failed}</dt>
                        <dd>{agent.failed}</dd>
                      </div>
                      <div>
                        <dt>{page.fields.result}</dt>
                        <dd>{agent.result}</dd>
                      </div>
                    </dl>
                  </li>
                ))}
              </ul>
            )}

            <h2 className="factory-page__heading factory-page__heading--stack">
              {page.sections.stack}
            </h2>
            <ul className="factory-page__stack">
              {stack.map((item) => (
                <li key={item.name} className="factory-page__stack-item">
                  <span className="factory-page__stack-name">{item.name}</span>
                  <span className="factory-page__stack-line">{item.line}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
    </>
  );
}
