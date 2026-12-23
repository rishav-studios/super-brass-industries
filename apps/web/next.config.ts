import createNextIntlPlugin from 'next-intl/plugin';
import { routing } from './i18n/routing';

const withNextIntl = createNextIntlPlugin('./i18n/request.ts');

/** @type {import('next').NextConfig} */
const nextConfig: import('next').NextConfig = {
    experimental: {
        viewTransition: true,
    },
    // The blog is served by Lumenario at /blogs. Send the old local /blog pages
    // (any language, any article) there permanently.
    async redirects() {
        const prefixed = routing.locales.filter((l) => l !== routing.defaultLocale).join('|');
        return [
            { source: '/blog', destination: '/blogs/', permanent: true },
            { source: '/blog/:slug*', destination: '/blogs/', permanent: true },
            { source: `/:locale(${prefixed})/blog`, destination: '/blogs/', permanent: true },
            { source: `/:locale(${prefixed})/blog/:slug*`, destination: '/blogs/', permanent: true },
        ];
    },
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'res.cloudinary.com',
                pathname: '/**',
            },
            {
                protocol: 'https',
                hostname: 'www.beeaerospace.com',
                pathname: '/**',
            },
            {
                protocol: 'https',
                hostname: 'jpouktmcsliceesoassj.supabase.co',
                pathname: '/**',
            }
        ]

    }
};

export default withNextIntl(nextConfig);
