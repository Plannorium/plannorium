import type { ComponentType } from 'react';
import type { ProductKey } from './products';
import CureniumInfographic from './Curenium';
import IdentityInfographic from './Identity';
import SignInfographic from './Sign';
import AenexInfographic from './Aenex';
import FabrinInfographic from './Fabrin';

export { productMeta } from './products';
export type { ProductKey, ProductMeta, ProductStatus } from './products';

export const productInfographics: Record<ProductKey, ComponentType> = {
  curenium: CureniumInfographic,
  id: IdentityInfographic,
  sign: SignInfographic,
  aenex: AenexInfographic,
  fabrin: FabrinInfographic,
};
