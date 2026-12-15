const nextConfig = {
  async rewrites() {
    return { beforeFiles: [{ source: '/', destination: '/nova-black-standalone.html' }] };
  },
};
export default nextConfig;
