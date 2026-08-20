// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import pkg from './package.json';


// https://astro.build/config
export default defineConfig({
  site: 'https://bh08.net',
  integrations: [
    starlight({
      pagination: false,
      favicon: '/favicon.png',
      components: {
        Footer: './src/components/Footer.astro',
        Head: './src/components/Head.astro',
      },
      title: 'bh08.net',
      lastUpdated: true,
      social: [
        { label: 'Discord', href: 'https://discord.gg/FCQMjqqydG', icon: 'discord' },
        { label: 'GitHub', href: 'https://github.com/bh08-net/website', icon: 'github' },
        { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ben-harris42', icon: 'linkedin' },
        { label: 'Email', href: 'mailto:ben@bh08.net', icon: 'email' },
      ],      
      sidebar: [
        {
          label: 'Home',
          link: '/',
        },
        {
          label: 'Projects',
          items: [{ autogenerate: { directory: 'projects' } }],
        },
        {
          label: 'About Me',
          items: [{ autogenerate: { directory: 'about' } }],
        },
        {
          label: 'Archived',
          items: [{ autogenerate: { directory: 'archived' } }],
        },
        {
          label: 'Privacy Policy',
          link: '/privacy',
        },
      ],
    }),
  ],
  vite: {
    define: {
      'import.meta.env.PKG_VERSION': JSON.stringify(pkg.version),
    },
  },
});
