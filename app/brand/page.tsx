import BrandClient from './BrandClient';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  path: '/brand',
  title: 'Design and brand story',
  description: 'The master mark, palette, action geometry, and design principles behind Plannorium.',
});

export default function Page() {
  return <BrandClient />;
}
