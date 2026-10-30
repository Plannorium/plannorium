import CompanyPage from '@/components/premium/CompanyPage';
import { pageMetadata } from '@/lib/seo';
export const metadata = pageMetadata({path:'/team',title:'Our team',description:'Meet the people shaping Plannorium’s products, engineering, quality and support.'});
export default function Page() { return <CompanyPage page="team" />; }
