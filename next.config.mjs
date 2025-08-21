/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        formats: ['image/webp'],
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'adm.fintehinvest.ru',
                port: '443', // Укажи порт
                pathname: '/uploads/**', // Доступ к папке с изображениями
            },
            {
                protocol: 'https',
                hostname: 'fintehinvest.ru',
                port: '443', // Укажи порт
                pathname: '/media/**', // Доступ к папке с изображениями
            },
            {
                protocol: 'http',
                hostname: 'localhost',
                port: '3000',
                pathname: '/uploads/**',
            }
        ],
        domains: ['adm.fintehinvest.ru', 'fintehinvest.ru', 'localhost'],
        minimumCacheTTL: 86400
    },
};

export default nextConfig;
