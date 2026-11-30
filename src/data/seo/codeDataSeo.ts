import type { ToolSeoDetail } from '../toolSeoData';
import { CODE_DATA_SEO_PART1 } from './codeDataSeoPart1';
import { CODE_DATA_SEO_PART2 } from './codeDataSeoPart2';

export const CODE_DATA_SEO: Record<string, ToolSeoDetail> = {
  ...CODE_DATA_SEO_PART1,
  ...CODE_DATA_SEO_PART2,
};
