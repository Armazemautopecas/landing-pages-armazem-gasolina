import CFG from './config.json';
import LifanV2Page, { v2Metadata } from '../../_components/LifanV2Page';

export const dynamic = 'force-static';
export const metadata = v2Metadata(CFG);

export default function Page() {
  return <LifanV2Page CFG={CFG} />;
}
