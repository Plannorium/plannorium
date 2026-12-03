import Image from 'next/image';
import { PlannoriumMark } from '@/components/brand/PlannoriumWordmark';
import { SignMark } from '@/components/brand/SignMark';
import { productByKey, type ProductKey } from './infographics/products';

export default function HomeProductMark({ product, size = 48 }: { product: ProductKey; size?: number }) {
  return <span className={`home-product-mark home-product-mark-${product}`} aria-hidden="true">
    {product === 'id' ? <PlannoriumMark /> : product === 'sign' ? <SignMark /> : <Image src={productByKey(product).logo} width={size} height={size} alt="" />}
  </span>;
}
