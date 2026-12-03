import type { ComponentType } from 'react';
import HealthcareIcon from '@/components/brand/HealthcareIcon';
import { Fingerprint, FileSignature, BookOpen, ShoppingBag } from 'lucide-react';

export type ProductKey = 'curenium' | 'id' | 'sign' | 'aenex' | 'fabrin';
/** The text for each status is `productStatus` in lib/translations.ts. */
export type ProductStatus = 'available' | 'december' | 'q1_2027' | 'development';

export interface ProductMeta {
  key: ProductKey;
  icon: ComponentType<{ size?: number; className?: string }>;
  logo: string;
  logoClass?: string;
  status: ProductStatus;
  link: string;
}

/**
 * The only list of product logos, launch dates and links. Every page reads it.
 * On Tuesday 8 December 2026, change Curenium's status to 'available'.
 */
export const productMeta: ProductMeta[] = [
  { key: 'curenium', icon: HealthcareIcon, logo: '/curenium-mark.svg', status: 'december', link: 'https://curenium.com' },
  { key: 'id', icon: Fingerprint, logo: '/plannorium-icon.png', status: 'available', link: 'https://id.plannorium.com' },
  { key: 'sign', icon: FileSignature, logo: '/sign-mark.svg', status: 'q1_2027', link: 'https://sign.plannorium.com' },
  { key: 'aenex', icon: BookOpen, logo: '/Aenex--white.png', status: 'q1_2027', link: 'https://aenex.plannorium.com' },
  { key: 'fabrin', icon: ShoppingBag, logo: '/fabrin-logo.png', logoClass: 'w-9 h-auto brightness-0 invert', status: 'development', link: 'https://fabrin.plannorium.com' },
];

export function productByKey(key: string): ProductMeta {
  const product = productMeta.find((item) => item.key === key);
  if (!product) throw new Error(`Unknown product: ${key}`);
  return product;
}

/** The products people choose between. Plannorium ID is the account they share. */
export const showcaseKeys = ['curenium', 'sign', 'aenex', 'fabrin'] as const;
export type ShowcaseKey = (typeof showcaseKeys)[number];
