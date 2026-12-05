const nextConfig = {
    experimental: {
        serverComponentsExternalPackages: ['better-sqlite3'],
        outputFileTracingIncludes: {
            '/api/**/*': ['./zen-money.db']
        }
    }
};

export default nextConfig;
