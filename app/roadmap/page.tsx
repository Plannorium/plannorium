import CompanyPage from '@/components/premium/CompanyPage';
import { pageMetadata } from '@/lib/seo';
export const metadata = pageMetadata({path:'/roadmap',title:'Roadmap',description:'What Plannorium has built, what is in progress, and what comes next.'});
export default function Page() { return <CompanyPage page="roadmap" />; }
