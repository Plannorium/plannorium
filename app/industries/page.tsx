import CompanyPage from '@/components/premium/CompanyPage';
import { pageMetadata } from '@/lib/seo';
export const metadata = pageMetadata({path:'/industries',title:'Industries',description:'How Plannorium approaches healthcare, agreements, team knowledge and commerce.'});
export default function Page() { return <CompanyPage page="industries" />; }
