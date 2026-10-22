import type { ComponentType } from 'react';
import HealthcareIcon from '@/components/brand/HealthcareIcon';
import { Fingerprint, FileSignature, BookOpen, ShoppingBag } from 'lucide-react';

export type ProductKey = 'curenium' | 'id' | 'sign' | 'aenex' | 'fabrin';
export type ProductStatus = 'october' | 'q4' | 'active';

export interface ProductMeta {
  key: ProductKey;
  icon: ComponentType<{ size?: number; className?: string }>;
  logo: string;
  logoClass?: string;
  status: ProductStatus;
  link: string;
}

/** Single source for product logos, launch status and links. Ordered by launch. */
export const productMeta: ProductMeta[] = [
  { key: 'curenium', icon: HealthcareIcon, logo: '/curenium-mark.svg', status: 'october', link: 'https://curenium.plannorium.com' },
  { key: 'id', icon: Fingerprint, logo: '/plannorium-icon.png', status: 'active', link: 'https://id.plannorium.com' },
  { key: 'sign', icon: FileSignature, logo: '/sign-mark.svg', status: 'q4', link: 'https://sign.plannorium.com' },
  { key: 'aenex', icon: BookOpen, logo: '/Aenex--white.png', status: 'q4', link: 'https://aenex.plannorium.com' },
  { key: 'fabrin', icon: ShoppingBag, logo: '/fabrin-logo.png', logoClass: 'w-9 h-auto brightness-0 invert', status: 'q4', link: 'https://fabrin.plannorium.com' },
];
