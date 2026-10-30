import CompanyPage from '@/components/premium/CompanyPage';
import { pageMetadata } from '@/lib/seo';
export const metadata = pageMetadata({path:'/brand',title:'Design and brand story',description:'The mark, colours and design principles behind Plannorium.'});
export default function Page() { return <CompanyPage page="brand" />; }
