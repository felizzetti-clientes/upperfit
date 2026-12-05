import type { MetadataRoute } from 'next';
import { business, navigation } from '@/data/business';
export const dynamic = 'force-static';
export default function sitemap(): MetadataRoute.Sitemap {
  return navigation.map(({href}) => ({url:business.origin + href}));
}
