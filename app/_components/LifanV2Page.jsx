import './styles.css';
import LandingClient from './LandingClient';
import TrustBar from './TrustBar';
import StockSection from './StockSection';
import WhySection from './WhySection';
import Testimonials from './Testimonials';
import FAQ from './FAQ';
import FinalCTA from './FinalCTA';
import MidCTA from './MidCTA';
import Footer from './Footer';
import { WhatsAppIcon } from './atoms';
import { waLink } from './lib/wa';
import { buildJsonLd } from './lib/jsonld';
import CRITICAL_CSS from './criticalCss';

// Versão 2 das LPs Lifan (28/11/2026): mesma página da v1 + bloco "o que temos"
// logo abaixo do topo. Fica numa URL de demonstração (/pecas-lifan-<m>/v2/),
// fora do Google (noindex) e sem anúncio apontando, até o Vinicius aprovar.
// O cfg.slug é o MESMO da v1 (pecas-lifan-<m>): o link do WhatsApp passa pela
// mesma bridge /wa/<slug> e o painel de anúncios conta igual.

const SITE_URL = 'https://www.armazemautopecas.com.br';

export function v2Metadata(CFG) {
  return {
    metadataBase: new URL(SITE_URL),
    title: CFG.seo.title,
    description: CFG.seo.description,
    alternates: { canonical: CFG.seo.canonical_path },
    robots: { index: false, follow: false },
    openGraph: {
      type: 'website',
      locale: 'pt_BR',
      siteName: 'Armazém Auto Peças',
      title: CFG.seo.title,
      description: CFG.seo.description,
      url: `${SITE_URL}${CFG.seo.canonical_path}`,
      images: [{ url: `${SITE_URL}${CFG.seo.canonical_path}${CFG.seo.og_image}`, alt: CFG.seo.og_image_alt }],
    },
  };
}

export default function LifanV2Page({ CFG }) {
  const jsonLd = buildJsonLd(CFG, `${SITE_URL}${CFG.seo.canonical_path}`, { oemCount: 0 });
  const heroBase = CFG.hero.foto_static.replace(/\.webp$/, '');
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CRITICAL_CSS }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <link rel="preload" as="image" href={`${CFG.seo.canonical_path}${heroBase}-600.webp`} type="image/webp" media="(max-width: 768px)" fetchPriority="high" />
      <link rel="preload" as="image" href={`${CFG.seo.canonical_path}${heroBase}.webp`} type="image/webp" media="(min-width: 769px)" fetchPriority="high" />

      <LandingClient cfg={CFG}>
        <TrustBar cfg={CFG} style="numbers" />
      </LandingClient>

      <StockSection cfg={CFG} />
      <WhySection cfg={CFG} style="stacked" />
      <Testimonials cfg={CFG} />
      <MidCTA cfg={CFG} />
      <FAQ cfg={CFG} />
      <MidCTA cfg={CFG} />
      <FinalCTA cfg={CFG} />
      <Footer />

      <a className="wa-fab" href={waLink(CFG.wa.fab_default, CFG.slug)} target="_blank" rel="noreferrer" aria-label="WhatsApp">
        <WhatsAppIcon size={24} />
      </a>
    </>
  );
}
