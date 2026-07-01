export const navItems: NavItem[] = [
  {
    type: 'link',
    href: '/',
    label: 'Beranda',
  },
  {
    type: 'link',
    label: 'Chatbot',
    href: '/text-generator',
  },
  {
    type: 'link',
    label: 'Daftar Peraturan',
    href: '/pricing',
  },
  {
    type: 'link',
    label: 'Panduan Penggunaan',
    href: '/guide',
  },
];

type NavItem =
  | {
      type: 'link';
      label: string;
      href: string;
    }
  | {
      type: 'dropdown';
      label: string;
      items: { label: string; href: string }[];
    };
