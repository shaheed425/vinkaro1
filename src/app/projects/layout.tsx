import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Projects & Capabilities',
  description:
    'Explore VINKARO Modular Integration LLP capabilities across modular accommodation, steel structural frameworks, basement foundations, cottages, and hospitality.',
  alternates: { canonical: '/projects' },
};

export default function ProjectsLayout({ children }: { children: ReactNode }) {
  return children;
}
