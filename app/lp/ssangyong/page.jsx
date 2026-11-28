import CFG from './config.json';
import '../../_components/styles.css';
import LandingClient from '../../_components/LandingClient';
import TrustBar from '../../_components/TrustBar';
import StockGroups from './StockGroups';
import WhySection from '../../_components/WhySection';
import Testimonials from '../../_components/Testimonials';
import MidCTA from '../../_components/MidCTA';
import FAQ from '../../_components/FAQ';
import FinalCTA from '../../_components/FinalCTA';
import Footer from '../../_components/Footer';
import { WhatsAppIcon } from '../../_components/atoms';
import { waLink } from '../../_components/lib/wa';
import CRITICAL_CSS from '../../_components/criticalCss';

// LP geral da marca (hoje /lp/ssangyong/ dá 404). Demonstração: noindex e sem
// anúncio apontando até o Vinicius aprovar. Rota estática vence a /lp/[modelo].

export const dynamic = 'force-static';
export const metadata = {
  title: CFG.seo.title,
  description: CFG.seo.description,
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CRITICAL_CSS }} />
      <LandingClient cfg={CFG}>
        <TrustBar cfg={CFG} style="numbers" />
      </LandingClient>
      <StockGroups cfg={CFG} />
      <WhySection cfg={CFG} style="stacked" />
      <Testimonials cfg={CFG} />
      <MidCTA cfg={CFG} />
      <FAQ cfg={CFG} />
      <FinalCTA cfg={CFG} />
      <Footer />
      <a className="wa-fab" href={waLink(CFG.wa.fab_default, CFG.slug)} target="_blank" rel="noreferrer" aria-label="WhatsApp">
        <WhatsAppIcon size={24} />
      </a>
    </>
  );
}
