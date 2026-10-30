import Image from 'next/image';
import { PlannoriumMark } from '@/components/brand/PlannoriumWordmark';
import { SignMark } from '@/components/brand/SignMark';

export const homeProductLinks = [
  { key: 'curenium', href: 'https://curenium.plannorium.com', status: 'november' },
  { key: 'sign', href: 'https://sign.plannorium.com', status: 'q4' },
  { key: 'id', href: 'https://id.plannorium.com', status: 'development' },
  { key: 'aenex', href: 'https://aenex.plannorium.com', status: 'q4' },
  { key: 'fabrin', href: 'https://fabrin.plannorium.com', status: 'development' },
] as const;

export default function HomeProductMark({ index }: { index: number }) {
  return <span className={`home-product-mark home-product-mark-${index}`} aria-hidden="true">
    {index === 2 ? <PlannoriumMark /> : index === 1 ? <SignMark /> : <Image src={index === 0 ? '/curenium-mark.svg' : index === 3 ? '/Aenex--white.png' : '/fabrin-logo.png'} width={48} height={48} alt="" />}
  </span>;
}
