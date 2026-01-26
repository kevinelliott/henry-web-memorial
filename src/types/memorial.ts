export interface Memorial {
  id: string;
  url: string;
  name: string;
  epitaph: string;
  category: 'apps' | 'websites' | 'services' | 'forums' | 'blogs' | 'other';
  born?: string; // e.g., "2005"
  died: string; // e.g., "2023"
  submittedAt: string;
  waybackUrl?: string;
  upvotes: number;
}

export type Category = Memorial['category'];

export const categoryLabels: Record<Category, string> = {
  apps: '📱 Fallen Apps',
  websites: '🌐 Departed Domains',
  services: '⚙️ Silent Services',
  forums: '💬 Lost Communities',
  blogs: '✍️ Faded Voices',
  other: '🔗 Lost Links',
};
